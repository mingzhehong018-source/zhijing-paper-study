const tokens = /\s*(\d+(?:\.\d*)?(?:[eE][+-]?\d+)?|\.\d+(?:[eE][+-]?\d+)?|[a-z][a-z0-9_]*|[()+*/^,-])/yiu;
const operators = {'+':'add','-':'subtract','*':'multiply','/':'divide','^':'power'};
const functions = {exp:1,min:2,max:2,sqrt:1};

export function compileFormula(source) {
  if (typeof source!=='string' || source.length>500) throw Error('invalid_formula');
  source=source.trim();
  const parts=[];
  let position=0;
  while(position<source.length){
    tokens.lastIndex=position;
    const result=tokens.exec(source);
    if(!result || parts.length>=90) throw Error('invalid_formula');
    parts.push(result[1]);
    position=tokens.lastIndex;
  }
  let index=0;
  function symbol(value){
    if(parts[index]!==value) throw Error('invalid_formula');
    index++;
  }
  function primary(){
    const token=parts[index++];
    if(!token) throw Error('invalid_formula');
    if(token==='('){
      const wrapped=expression();
      symbol(')');
      return wrapped;
    }
    if (/^(?:\d|\.\d)/u.test(token)) {
      const value=Number(token);
      if (!Number.isFinite(value)) throw Error('invalid_formula');
      return value;
    }
    if(!/^[a-z][a-z0-9_]{0,31}$/u.test(token)) throw Error('invalid_formula');
    if(parts[index]!=='(') return {op:'value',id:token};
    if(!Object.hasOwn(functions,token)) throw Error('invalid_formula_function');
    index++;
    const args=[expression()];
    if(functions[token]===2){ symbol(','); args.push(expression()); }
    symbol(')');
    return token === 'sqrt' ? {op:'power',args:[args[0],0.5]} : {op:token,args};
  }
  function unary(){
    if(parts[index]==='-'){ index++; return {op:'subtract',args:[0,unary()]}; }
    const base=primary();
    if(parts[index]!=='^') return base;
    index++;
    return {op:'power',args:[base,unary()]};
  }
  function left(next,allowed){
    let node=next();
    while(allowed.includes(parts[index])){
      const op=operators[parts[index++]];
      node={op,args:[node,next()]};
    }
    return node;
  }
  function expression(){return left(()=>left(unary,['*','/']),['+','-']);}
  const result=expression();
  if(index!==parts.length) throw Error('invalid_formula');
  return result;
}
