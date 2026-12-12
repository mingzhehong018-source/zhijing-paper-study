const runScienceState = globalThis.zhijingRunScienceState;

for (const root of document.querySelectorAll('[data-experiment]')) {
  const model = JSON.parse(root.querySelector('script[type="application/json"]').textContent);
  const sliders = new Map();
  const readings = new Map();
  const extrema = new Map();
  const initial = runScienceState(model).controls;
  const units = new Map();
  const controls = root.querySelector('.controls');
  const output = root.querySelector('.readings');
  const update = () => {
    const values = Object.fromEntries([...sliders].map(([id, slider]) => [id, Number(slider.value)]));
    for (const [id, slider] of sliders) slider.nextElementSibling.textContent = Number(slider.value).toLocaleString('zh-CN',{maximumFractionDigits:4});
    try {
      const state = runScienceState(model,values);
      const scales = new Map(extrema);
      const signedUnits = new Map(units);
      for (const {value,unit} of Object.values(state.quantities)) {
        scales.set(unit,Math.max(scales.get(unit),Math.abs(value)));
        if (value<0) signedUnits.set(unit,true);
      }
      for (const [id, {value,unit}] of Object.entries(state.quantities)) {
        const {field, bar} = readings.get(id);
        field.textContent = Number(value.toPrecision(5)).toLocaleString('zh-CN',{maximumSignificantDigits:5}) + (unit ? ' ' + unit : '');
        const scale = scales.get(unit) || 1;
        const signed = signedUnits.get(unit);
        const width = 100 * Math.abs(value) / scale * (signed ? 0.5 : 1);
        bar.style.width = width + '%';
        bar.style.left = (signed ? (value < 0 ? 50 - width : 50) : 0) + '%';
      }
      root.querySelector('.experiment-error').textContent = '';
    } catch {
      root.querySelector('.experiment-error').textContent = '当前设置超出模型可计算范围。';
    }
  };
  for (const control of model.controls) {
    const label = document.createElement('label');
    const name = document.createElement('span');
    name.textContent = control.label;
    const slider = document.createElement('input');
    Object.assign(slider,{type:'range',min:control.min,max:control.max,step:'any',value:control.initial});
    slider.dataset.control=control.id;
    slider.addEventListener('input',update);
    label.append(name,slider,document.createElement('output'));
    controls.append(label);
    sliders.set(control.id,slider);
  }
  const trials = [initial,...model.controls.flatMap(({id,min,max})=>[{...initial,[id]:min},{...initial,[id]:max}])];
  for (const trial of trials) {
    for (const {value,unit} of Object.values(runScienceState(model,trial).quantities)) {
      extrema.set(unit,Math.max(extrema.get(unit) ?? 0,Math.abs(value)));
      units.set(unit,Boolean(units.get(unit) || value < 0));
    }
  }
  for (const q of model.quantities) {
    const row=document.createElement('div');
    const label=document.createElement('span');
    const bar=document.createElement('i');
    const track=document.createElement('div');
    const field=document.createElement('output');
    label.textContent=q.label;
    field.dataset.quantity=q.id;
    track.className='bar-track';
    track.append(bar);
    row.append(label,field,track);
    output.append(row);
    readings.set(q.id,{field,bar});
  }
  let timer;
  const time = model.controls.find(c=>c.id==='time');
  const play=root.querySelector('[data-play]');
  const stop = () => { clearInterval(timer); timer=undefined; play.textContent='播放'; };
  if (time) {
    play.hidden=false;
    play.addEventListener('click',()=>{
      if (timer) return stop();
      play.textContent='暂停';
      const slider=sliders.get(time.id);
      timer=setInterval(()=>{
        const value = Number(slider.value)+(time.max-time.min)/120;
        slider.value=String(value>time.max ? time.min : value);
        update();
      },45);
    });
  }
  root.querySelector('[data-reset]').addEventListener('click',()=>{
    stop();
    for (const [id,slider] of sliders) slider.value=initial[id];
    update();
  });
  update();
}

const job = document.querySelector('#job');
if (job) {
  job.addEventListener('submit',async event=>{
    event.preventDefault();
    const button=job.querySelector('button[type="submit"]');
    const status=job.querySelector('[role="status"]');
    const values=new FormData(job);
    button.disabled=true;
    status.textContent='正在提交…';
    try {
      const file=values.get('file');
      const uploads=file.size ? [{name:file.name,text:await file.text()}] : [];
      const response=await fetch('/api/runs',{method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({topic:values.get('topic'),foundation:values.get('foundation') || undefined,uploads})});
      const submission=await response.json();
      if (!response.ok) throw Error(submission.error);
      const poll=async ()=>{
        try {
          const result = await fetch('/api/runs/'+submission.id).then(resp=>resp.json());
          status.textContent=result.stage ? '当前阶段 '+result.stage : result.status;
          if (result.status==='running') setTimeout(poll,2000);
          else if (result.status==='complete') location.assign('/runs/'+submission.id);
          else button.disabled=false;
        } catch { status.textContent='无法读取生成进度'; button.disabled=false; }
      };
      poll();
    } catch (error) {
      status.textContent='提交失败 · '+ error.message;
      button.disabled=false;
    }
  });
}
