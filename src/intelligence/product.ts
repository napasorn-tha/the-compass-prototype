import {domainsFor,type Domain,type TestSubject,type Response,diagnosis} from './irt.ts'
export type ProductIdentity={portfolioId:string;subjectId:string;courseId:string;sku:string;version:string;variant:string;bundleId:string|null}
export type ProductAvailability={available:boolean;launchDate:string;stock:number|null;capacity:number|null;replacement:'current'|'obsolete'|'planned'}
export type Resource=ProductIdentity & {id:string;name:string;domain:Domain;subject:TestSubject;hours:number;price:number;grade:string;format:'Anywhere'|'Branch';prerequisite:boolean;availability:ProductAvailability}
const available:ProductAvailability={available:true,launchDate:'2026-01-01',stock:null,capacity:200,replacement:'current'}
export const resources:Resource[]=(['Biology','Mathematics'] as const).flatMap(subject=>domainsFor(subject).flatMap((domain,i)=>[0,1,2].map(t=>{
 const id=subject.slice(0,3).toUpperCase()+'-'+i+'-'+t
 return {id,portfolioId:subject==='Biology'?'SCI':'MATH',subjectId:subject.toUpperCase(),courseId:id,sku:id+'-V1',version:'1',variant:t===0?'Free practice':t===1?'Foundation':'Advanced',bundleId:null,name:domain+(t===0?' · free evidence practice':t===1?' · foundation module':' · advanced practice'),domain,subject,hours:t===0?1:t===1?3:6,price:t===0?0:t===1?450:950,grade:'Upper Secondary',format:'Anywhere',prerequisite:t===2,availability:t===2&&i===0?{...available,available:false,replacement:'obsolete'}:available}
})))
export function checkAvailability(a:ProductAvailability,asOf='2026-12-27'){return a.available&&a.replacement==='current'&&a.launchDate<=asOf&&(a.stock===null||a.stock>0)&&(a.capacity===null||a.capacity>0)}
export type PrescriptionContext={subject:TestSubject;goal:string;hours:number;budget:number;format:string;grade:string;completed: boolean;previous:string[]}
export function eligibleResource(r:Resource,ctx:PrescriptionContext){return checkAvailability(r.availability)&&r.subject===ctx.subject&&r.grade===ctx.grade&&r.price<=ctx.budget&&r.hours<=ctx.hours&&(!r.prerequisite||ctx.completed)&&!ctx.previous.includes(r.id)&&(r.format===ctx.format||ctx.format==='Hybrid'||r.price===0)}
export function prescribe(responses:Response[],ctx:PrescriptionContext){
 const entries=diagnosis(responses,ctx.subject).sort((a,b)=>a.theta-b.theta)
 let budget=ctx.budget,hours=ctx.hours
 return entries.flatMap(d=>{
  if(d.state==='Sufficient readiness')return []
  const type=d.state==='Requires reinforcement'?'Foundation':'Free practice'
  const candidates=resources.filter(r=>r.domain===d.domain&&eligibleResource(r,{...ctx,budget,hours}))
  const resource=candidates.find(r=>r.variant===type)||candidates.find(r=>r.price===0)
  if(!resource)return []
  budget-=resource.price;hours-=resource.hours
  return [{resource,reason:d.state==='More assessment needed'?'Collect more evidence before classifying this domain.':'Targeted reinforcement based on domain evidence; no full course needed.',checkpoint:'Complete practice then reassess with linked item pool',diagnosis:d.state}]
 })
}
export type DemandForecast={contractVersion:'1.0';generatedAt:string;period:string;product:ProductIdentity;expectedEnrollments:number;method:string;synthetic:true}
export const coreProducts: {product:ProductIdentity;availability:ProductAvailability}[] = (['Biology','Mathematics','Chemistry'] as const).map(subject=>({product:{portfolioId:subject==='Mathematics'?'MATH':'SCI',subjectId:subject.toUpperCase(),courseId:subject.toUpperCase()+'-CORE',sku:subject.toUpperCase()+'-CORE-V1',version:'1',variant:'Core',bundleId:null},availability:{...available,stock:350,capacity:500}}))
export const mockProductOS={contractVersion:'1.0',mode:'mock' as const,getAvailability:(sku:string)=>resources.find(r=>r.sku===sku)?.availability??coreProducts.find(r=>r.product.sku===sku)?.availability??null,submitForecast:(forecast:DemandForecast[])=>({accepted:forecast.length,mode:'mock' as const,forecast})}
