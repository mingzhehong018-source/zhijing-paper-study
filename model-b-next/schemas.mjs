const string={type:'string'};
const number={type:'number'};
const boolean={type:'boolean'};
const nil={type:'null'};
const array=items=>({type:'array',items});
const object=properties=>({type:'object',properties,required:Object.keys(properties),additionalProperties:false});
const choice=(...values)=>({type:'string',enum:values});
const either=(...variants)=>({anyOf:variants});

export function stageSchema(stage, payload) {
  const sourceIds=payload.allowedSourceIds ?? payload.records?.map(r=>r.id) ?? [];
  const source=array(sourceIds.length ? choice(...sourceIds) : string);
  const outcome=object({text:string,sourceIds:source});
  const experiment=object({bottleneck:string,prediction:string,variable:string,observable:string,inference:string,boundary:string});
  const blockIds=payload.sections?.flatMap(section=>section.blocks.map(block=>block.id)) ?? [];
  const blockId=blockIds.length ? choice('',...blockIds) : string;
  const outcomes=payload.outcomes?.map(item=>item.id) ?? [];
  const factCheck=object({id:outcomes.length ? choice(...outcomes) : string,
    decision:choice('pass','revise'),blockId,quote:string,reason:string});
  switch(stage) {
    case 'research': return object({
      title:string,goal:string,method:string,reasoning:array(string),outcomes:array(outcome),
      gaps:array(object({text:string,blocking:boolean})),experiment:either(experiment,nil)
    });
    case 'lock': return object({probes:array(object({
      id:string,outcomeIds:array(choice(...payload.outcomes.map(o=>o.id))),question:string,criterion:string
    }))});
    case 'write': return object({title:string,lead:string,sections:array(object({id:string,title:string,
      blocks:array(object({id:string,type:choice('p','math'),text:string,sourceIds:source}))})),
      takeaways:array(string),experimentSectionId:either(string,nil)});
    case 'integrate': return either(object({before:string,after:string,blockId:string,quote:string}),object({rejection:string}));
    case 'fact': return object({version:choice(payload.version),issues:array(string),checks:array(factCheck)});
    case 'reader': return object({version:choice(payload.version),answers:array(object({
      id:choice(...payload.questions.map(q=>q.id)),answer:string,blockId,quote:string,blockage:string
    }))});
    case 'grade': return object({version:choice(payload.version),checks:array(object({
      id:choice(...payload.probes.map(p=>p.id)),decision:choice('pass','revise'),reason:string
    }))});
    case 'zslie.review': return object({findings:array(object({
      category:choice('scientific','visual','education','engineering'),
      location:{...string,minLength:1},claim:{...string,minLength:1},evidence:{...string,minLength:1},
      confirmed:boolean,blocking:boolean
    })),protectedContent:array({...string,minLength:1}),verdict:choice('keep','revise')});
    case 'zslie.create':
    case 'zslie.repair': {
      const expression=either(number,{type:'object'});
      const model=object({kind:choice('quantitative','conceptual'),boundary:string,
        controls:array(object({id:string,label:string,min:number,max:number,initial:number})),
        quantities:array(object({id:string,label:string,unit:string,expression}))});
      return object({anchor:object({nodeId:string,quote:string}),bottleneck:string,evidence:array(string),
        explanation:string,assumptions:array(string),mode:choice('prose','interactive'),html:either(string,nil),
        scienceModel:either(model,nil)});
    }
  }
}

export function zslieSchema(stage,input) {
  const schema=stageSchema(stage,{});
  if (stage==='zslie.review' || typeof input!=='string') return schema;
  const context=JSON.parse(input).context;
  const quotes=context?.context?.allowedAnchorQuotes ?? [];
  schema.properties.anchor=object({
    nodeId:context?.currentNodeId ? choice(context.currentNodeId) : string,
    quote:quotes.length ? choice(...quotes) : string
  });
  const properties=schema.properties;
  // Host supplies the empty HTML shell. The model supplies the scientific state only.
  properties.html=nil;
  const quantities=properties.scienceModel.anyOf[0].properties.quantities;
  quantities.items.properties.expression=either(number,{...string,minLength:1,maxLength:500});
  const nonempty={...string,minLength:1};
  Object.assign(properties,{bottleneck:nonempty,explanation:nonempty,
    evidence:{...array(nonempty),minItems:1},assumptions:array(nonempty)});
  return schema;
}
