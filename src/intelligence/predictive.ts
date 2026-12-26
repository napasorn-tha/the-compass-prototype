import {journeys,eligible,paid,div,type Journey} from './customer.ts'
export type ModelKind='churn'|'conversion'
export type FeatureRow={id:string;year:number;asOf:number;featureThrough:number;labelThrough:number;x:number[];y:0|1;grade:number;subject:string}
export const FEATURES=['Days since last purchase','Prior order count','Prior allocated spend (฿)','Prior subject diversity','Prior engagement count','Grade level','Years until graduation','Prior recommendations'] as const
const day=(year:number,d:number)=>year*366+d
const rowsByLearner=new Map<string,Journey[]>()
journeys.forEach(r=>rowsByLearner.set(r.learner.id,[...(rowsByLearner.get(r.learner.id)||[]),r]))
export function featuresAt(history:Journey[],asOf:number,grade:number){
 const events=history.filter(r=>day(r.year,0)<=asOf)
 const buys=events.filter(r=>r.events['Paid Enrollment']!==undefined&&day(r.year,r.events['Paid Enrollment']!)<=asOf)
 const validLines=buys.flatMap(r=>r.lines.filter(l=>l.orderId.endsWith('-0')||r.events['Repeat Purchase']!==undefined&&day(r.year,r.events['Repeat Purchase']!)<=asOf))
 const last=Math.max(asOf-730,...buys.map(r=>day(r.year,r.events['Repeat Purchase']!==undefined&&day(r.year,r.events['Repeat Purchase']!)<=asOf?r.events['Repeat Purchase']!:r.events['Paid Enrollment']!)))
 return [asOf-last,new Set(validLines.map(l=>l.orderId)).size,validLines.reduce((n,l)=>n+l.allocated,0),new Set(validLines.map(l=>l.subject)).size,events.filter(r=>r.events['Learning Engagement']!==undefined&&day(r.year,r.events['Learning Engagement']!)<=asOf).length,grade,12-grade,events.filter(r=>r.events.Recommendation!==undefined&&day(r.year,r.events.Recommendation!)<=asOf).length]
}
export function makeSamples(kind:ModelKind):FeatureRow[]{
 return journeys.flatMap(r=>{
  const history=rowsByLearner.get(r.learner.id)!
  if(kind==='churn'){
   if(!paid(r)||r.year>=2026||!eligible(r.learner,r.year+1))return []
   const asOf=day(r.year,365),next=history.find(x=>x.year===r.year+1)
   return [{id:r.learner.id,year:r.year,grade:r.grade,subject:r.learner.subject,asOf,featureThrough:asOf,labelThrough:day(r.year+1,365),x:featuresAt(history,asOf,r.grade),y:next&&paid(next)?0:1}]
  }
  if(r.events.Lead===undefined)return []
  const asOf=day(r.year,r.events.Lead),payment=r.events['Paid Enrollment'],y=payment!==undefined&&day(r.year,payment)<=asOf+30?1:0
  return [{id:r.learner.id,year:r.year,grade:r.grade,subject:r.learner.subject,asOf,featureThrough:asOf,labelThrough:asOf+30,x:featuresAt(history,asOf,r.grade),y}]
 })
}
export const validBoundary=(r:FeatureRow)=>r.featureThrough<=r.asOf&&r.labelThrough>r.asOf
const sigmoid=(z:number)=>1/(1+Math.exp(-Math.max(-40,Math.min(40,z))))
export type Model={kind:ModelKind;version:string;means:number[];scales:number[];weights:number[];intercept:number;train:FeatureRow[];validation:FeatureRow[];test:FeatureRow[];threshold:number}
export function score(model:Model,x:number[]){return sigmoid(model.intercept+model.weights.reduce((n,w,i)=>n+w*(x[i]-model.means[i])/model.scales[i],0))}
function fit(kind:ModelKind):Model{
 const all=makeSamples(kind).filter(validBoundary)
 const train=all.filter(r=>r.year<=(kind==='churn'?2023:2024)),validation=all.filter(r=>r.year===(kind==='churn'?2024:2025)),test=all.filter(r=>r.year===(kind==='churn'?2025:2026))
 const means=FEATURES.map((_,i)=>train.reduce((n,r)=>n+r.x[i],0)/train.length)
 const scales=FEATURES.map((_,i)=>Math.sqrt(train.reduce((n,r)=>n+(r.x[i]-means[i])**2,0)/train.length)||1)
 const weights=FEATURES.map(()=>0)
 let intercept=0
 const standardized=train.map(r=>({y:r.y,x:r.x.map((v,i)=>(v-means[i])/scales[i])}))
 for(let epoch=0;epoch<350;epoch++){
  const grad=weights.map(()=>0);let bias=0
  for(const r of standardized){const err=sigmoid(intercept+weights.reduce((n,w,i)=>n+w*r.x[i],0))-r.y;bias+=err;grad.forEach((_,i)=>grad[i]+=err*r.x[i])}
  intercept-=.2*bias/train.length;weights.forEach((w,i)=>weights[i]-=.2*(grad[i]/train.length+.015*w))
 }
 const model={kind,version:'LR-synthetic-v1.0',means,scales,weights,intercept,train,validation,test,threshold:.5}
 // Select a threshold using validation only (balanced accuracy, never test).
 let best=-1;for(const t of [.2,.3,.4,.5,.6,.7,.8]){
  const m=metrics(model,validation,t),balance=((m.recall??0)+(div(m.tn,m.tn+m.fp)??0))/2
  if(balance>best){best=balance;model.threshold=t}
 }
 return model
}
export function metrics(model:Model,rows:FeatureRow[],threshold=model.threshold){
 const pairs=rows.map(r=>({p:score(model,r.x),y:r.y})).sort((a,b)=>b.p-a.p)
 let tp=0,fp=0,tn=0,fn=0
 for(const r of pairs){if(r.p>=threshold){if(r.y)tp++;else fp++}else if(r.y)fn++;else tn++}
 const positives=tp+fn,negatives=tn+fp
 // Group tied scores; ROC and trapezoidal PR curves use proper tie handling.
 let roc=0,pr=0,t=0,f=0,prevT=0,prevF=0,prevRecall=0,prevPrecision=1
 for(let i=0;i<pairs.length;){const s=pairs[i].p;while(i<pairs.length&&pairs[i].p===s){if(pairs[i].y)t++;else f++;i++}
  const T=positives?t/positives:0,F=negatives?f/negatives:0,precision=t/(t+f)
  roc+=(F-prevF)*(T+prevT)/2;pr+=(T-prevRecall)*(precision+prevPrecision)/2
  prevT=T;prevF=F;prevRecall=T;prevPrecision=precision
 }
 const calibration=Array.from({length:5},(_,i)=>{const rs=pairs.filter(r=>Math.min(4,Math.floor(r.p*5))===i);return {bin:`${i*20}–${(i+1)*20}%`,n:rs.length,predicted:div(rs.reduce((n,r)=>n+r.p,0),rs.length),observed:div(rs.reduce((n,r)=>n+r.y,0),rs.length)}})
 return {roc:positives&&negatives?roc:null,pr:positives?pr:null,brier:div(pairs.reduce((n,r)=>n+(r.p-r.y)**2,0),pairs.length),precision:div(tp,tp+fp),recall:div(tp,tp+fn),tp,fp,tn,fn,calibration}
}
const cache:Partial<Record<ModelKind,Model>>={}
export function getModel(kind:ModelKind){return cache[kind]??(cache[kind]=fit(kind))}
export function explain(model:Model,row:FeatureRow){return FEATURES.map((name,i)=>({name,value:row.x[i],contribution:model.weights[i]*(row.x[i]-model.means[i])/model.scales[i]})).sort((a,b)=>Math.abs(b.contribution)-Math.abs(a.contribution))}
