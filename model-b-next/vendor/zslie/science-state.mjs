const operations=new Set(['add','subtract','multiply','divide','power','exp','min','max']);

function evaluateExpression(expression,values,budget={nodes:0}){
  if(++budget.nodes>160)throw Error('model_too_complex');
  if(typeof expression==='number'&&Number.isFinite(expression))return expression;
  if(!expression||typeof expression!=='object'||Array.isArray(expression))throw Error('invalid_expression');
  if(expression.op==='value'){
    if(typeof expression.id!=='string'||!values.has(expression.id))throw Error('unknown_model_variable');
    return values.get(expression.id);
  }
  if(!operations.has(expression.op)||!Array.isArray(expression.args)||expression.args.length<1||expression.args.length>3)
    throw Error('unsupported_model_operation');
  const args=expression.args.map(argument=>evaluateExpression(argument,values,budget));
  let result;
  switch(expression.op){
    case 'add': result=args.reduce((a,b)=>a+b,0);break;
    case 'subtract': if(args.length!==2)throw Error('invalid_model_arity');result=args[0]-args[1];break;
    case 'multiply': result=args.reduce((a,b)=>a*b,1);break;
    case 'divide': if(args.length!==2||args[1]===0)throw Error('invalid_model_division');result=args[0]/args[1];break;
    case 'power': if(args.length!==2)throw Error('invalid_model_arity');result=args[0]**args[1];break;
    case 'exp': if(args.length!==1)throw Error('invalid_model_arity');result=Math.exp(args[0]);break;
    case 'min': result=Math.min(...args);break;
    case 'max': result=Math.max(...args);break;
  }
  if(!Number.isFinite(result))throw Error('non_finite_science_state');
  return result;
}

export function validateScienceModel(model){
  if(!model||!['quantitative','conceptual'].includes(model.kind)||typeof model.boundary!=='string'||model.boundary.length>1200||
     !Array.isArray(model.controls)||model.controls.length>8||!Array.isArray(model.quantities)||model.quantities.length>24)
    throw Error('invalid_science_model');
  const ids=new Set();
  for(const control of model.controls){
    if(!control||!/^[a-z][a-z0-9_]{0,31}$/u.test(control.id)||ids.has(control.id)||typeof control.label!=='string'||
       !Number.isFinite(control.min)||!Number.isFinite(control.max)||!Number.isFinite(control.initial)||
       control.min>=control.max||control.initial<control.min||control.initial>control.max)throw Error('invalid_science_control');
    ids.add(control.id);
  }
  for(const quantity of model.quantities){
    if(!quantity||!/^[a-z][a-z0-9_]{0,31}$/u.test(quantity.id)||ids.has(quantity.id)||typeof quantity.label!=='string'||
       typeof quantity.unit!=='string'||quantity.unit.length>32)throw Error('invalid_science_quantity');
    const values=new Map(model.controls.map(control=>[control.id,control.initial]));
    for(const earlier of model.quantities){
      if(earlier===quantity)break;
      values.set(earlier.id,evaluateExpression(earlier.expression,values));
    }
    evaluateExpression(quantity.expression,values);
    ids.add(quantity.id);
  }
  return model;
}

export function runScienceState(model,overrides={}){
  validateScienceModel(model);
  const values=new Map();
  for(const control of model.controls){
    const value=Object.hasOwn(overrides,control.id)?overrides[control.id]:control.initial;
    if(!Number.isFinite(value)||value<control.min||value>control.max)throw Error('control_out_of_bounds:'+control.id);
    values.set(control.id,value);
  }
  for(const quantity of model.quantities)values.set(quantity.id,evaluateExpression(quantity.expression,values));
  return {controls:Object.fromEntries(model.controls.map(control=>[control.id,values.get(control.id)])),
    quantities:Object.fromEntries(model.quantities.map(quantity=>[quantity.id,{value:values.get(quantity.id),unit:quantity.unit}]))};
}
