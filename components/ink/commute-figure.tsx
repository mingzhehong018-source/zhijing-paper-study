"use client";
import { useState } from "react";

type Lens = "data" | "displays" | "centre" | "quantiles" | "sample-variance";
const captions: Record<Lens, string> = {
  data: "每个墨点代表一名学生的一次通勤。改变一条记录，样本里仍然只有八个人。",
  displays: "横轴每一格都代表 10 分钟。点之间的空白也有意义，它显示哪些时长没有出现在样本里。",
  centre: "最长的一次通勤改变了八人的总时间。中间两名学生仍然排在第四和第五位。",
  quantiles: "按上下两半各取中位数，四分位数是 11 和 19 分钟。最慢的一人走得再久，中间两半的中位位置依旧相同。",
  "sample-variance": "离均值越远，平方偏差增加得越快。移动最右侧的一条记录，观察以分钟表示的标准差。",
};
export default function CommuteFigure({lens}: {lens: Lens}) {
  const [last, setLast] = useState(22);
  const values = [8, 10, 12, 14, 16, 18, 20, last];
  const mean = values.reduce((sum, value) => sum + value, 0) / values.length;
  const sd = Math.sqrt(values.reduce((sum, value) => sum + (value - mean) ** 2, 0) / 7);
  const position = (value:number) => `${value / 65 * 100}%`;
  return <figure className="commute-figure">
    <figcaption>Eight journeys to campus <span>通勤时间 · 分钟</span></figcaption>
    <div className="commute-plot" role="img" aria-label={'Eight commute times in minutes: ' + values.join(', ')}>
      {values.map((v,i)=><i key={i} className={i===7?"moving":""} style={{left:position(v)}}/>)}
      {[0,10,20,30,40,50,60].map(t=><span key={t} style={{left:position(t)}}>{t}</span>)}
    </div>
    <label>Longest journey <output>{last} min</output>
      <input type="range" min="22" max="62" step="1" value={last} onChange={event=>setLast(Number(event.target.value))}/>
    </label>
    <p className="commute-readout" aria-live="polite">{lens==="quantiles"?"Q₁ 11 min　·　Q₃ 19 min　·　IQR 8 min":lens==="sample-variance"?`Mean ${mean.toFixed(1)} min　·　Sample SD ${sd.toFixed(1)} min`:lens==="centre"?`Mean ${mean.toFixed(2)} min　·　Median 15 min`:`Sample size 8　·　Observed span 8–${last} min`}</p>
    <p>{captions[lens]}</p>
  </figure>;
}
