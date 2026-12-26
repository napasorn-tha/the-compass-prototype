export const YEARS = [2023,2024,2025,2026] as const
export const STAGES = ['Awareness','Lead','Diagnostic','Recommendation','Paid Enrollment','Learning Engagement','Completion','Repeat Purchase'] as const
export type Stage = typeof STAGES[number]
export const SUBJECTS = ['Biology','Mathematics','Chemistry'] as const
export type Subject = typeof SUBJECTS[number]
export type School = {id:string; name:string; region:string; kind:'school'|'other'; population?:number[]}
export const schools:School[] = Array.from({length:24},(_,i)=>({id:'SCH-'+(i+1),name:['Cedar','Lotus','Jasmine','Orchid','Maple','Iris','Pine','Bamboo'][i%8]+' '+['Academy','School','College'][Math.floor(i/8)],region:['Bangkok','Central','North','Northeast','South'][i%5],kind:'school',population:i%7===0?undefined:Array.from({length:12},(_,g)=>150+(i*31+g*13)%240)}))
schools.push({id:'OTHER',name:'Independent learning centre',region:'Bangkok',kind:'other'})
export type Learner={id:string; admission:number; schoolId:string; region:string; subject:Subject; segment:'Academic content'|'Competitive examinations'; channel:string; campaign:string; portfolio:string; product:string; packageId:string}
export type OrderLine={id:string; orderId:string; subject:Subject; allocated:number; courseId:string; enrollmentId:string}
export type Journey={learner:Learner; year:number; grade:number; events:Partial<Record<Stage,number>>; lines:OrderLine[]}
export function seeded(seed:number){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}}
export const gradeAt=(l:Learner,y:number)=>12-(l.admission-(y+544-2500))
export const levelAt=(grade:number)=>grade<=6?'Primary':grade<=9?'Lower Secondary':'Upper Secondary'
export const eligible=(l:Learner,y:number)=>gradeAt(l,y)>=1&&gradeAt(l,y)<=12
export const div=(n:number,d:number)=>d>0?n/d:null
export const percent=(n:number|null)=>n===null?'—':(n*100).toFixed(1)+'%'
export const money=(n:number)=>'฿'+Math.round(n).toLocaleString()
export function makeJourneys(seed=1357):Journey[]{
 const rnd=seeded(seed), rows:Journey[]=[]
 for(let i=0;i<4200;i++){
  const school=schools[Math.floor(rnd()*schools.length)], subject=SUBJECTS[Math.floor(rnd()*3)], admission=66+Math.floor(rnd()*16)
  const learner:Learner={id:'L-'+String(i+1).padStart(5,'0'),admission,schoolId:school.id,region:school.region,subject,segment:i%3===0?'Competitive examinations':'Academic content',channel:['Website','Branch','Referral','Social'][Math.floor(rnd()*4)],campaign:['Organic','Exam prep','School outreach'][Math.floor(rnd()*3)],portfolio:subject==='Mathematics'?'Mathematics':'Science',product:subject+' Core',packageId:i%4===0?'Cross-subject bundle':i%3===0?'Subject pack':'Single course'}
  let priorPaid=false, priorEngaged=false
  for(const year of YEARS){
   if(!eligible(learner,year) || rnd()<.10)continue
   const events:Journey['events']={}, lines:OrderLine[]=[]
   const start=Math.floor(rnd()*210)
   let day=start
   for(let j=0;j<STAGES.length;j++){
    const grade=gradeAt(learner,year)
    const probability=[.91,priorPaid?.84:.71,.74,.88,Math.min(.93,.28+(priorPaid?.25:0)+(priorEngaged?.16:0)+grade*.025),.88,.73,.48][j]+(year===2026&&school.id==='SCH-2'?-.12:0)
    if(rnd()>probability)break
    events[STAGES[j]]=day;day+=1+Math.floor(rnd()*12)
   }
   if(events['Paid Enrollment']!==undefined){
    priorPaid=true
    priorEngaged=priorEngaged||events['Learning Engagement']!==undefined
    const orders=events['Repeat Purchase']!==undefined?2:1
    for(let k=0;k<orders;k++){
     const orderId=learner.id+'-'+year+'-'+k
     const total=learner.packageId==='Cross-subject bundle'?9000:learner.packageId==='Subject pack'?6500:3200
     const parts=learner.packageId==='Cross-subject bundle'?[subject,SUBJECTS[(SUBJECTS.indexOf(subject)+1)%3]]:[subject]
     parts.forEach((s,p)=>lines.push({id:orderId+'-'+p,orderId,subject:s,allocated:total/parts.length,courseId:s.toUpperCase()+'-CORE',enrollmentId:orderId+'-E'+p}))
    }
   }
   rows.push({learner,year,grade:gradeAt(learner,year),events,lines})
  }
 }
 return rows
}
export const journeys=makeJourneys()
export type Filters={year:number; admission:string; grade:string; level:string; segment:string; subject:string; portfolio:string; school:string; region:string; product:string; packageId:string; campaign:string; channel:string}
export const defaultFilters:Filters={year:2026,admission:'All',grade:'All',level:'All',segment:'All',subject:'All',portfolio:'All',school:'All',region:'All',product:'All',packageId:'All',campaign:'All',channel:'All'}
export function matches(r:Journey,f:Filters,withYear=true){
 const l=r.learner
 const pairs=[[f.admission,'DEK'+l.admission],[f.grade,String(r.grade)],[f.level,levelAt(r.grade)],[f.segment,l.segment],[f.subject,l.subject],[f.portfolio,l.portfolio],[f.school,l.schoolId],[f.region,l.region],[f.product,l.product],[f.packageId,l.packageId],[f.campaign,l.campaign],[f.channel,l.channel]]
 return (!withYear||r.year===f.year)&&pairs.every(([a,b])=>a==='All'||a===b)
}
export const paid=(r:Journey)=>r.lines.length>0
export const unique=(rs:Journey[])=>new Set(rs.map(r=>r.learner.id)).size
export function totals(rows:Journey[],subject='All'){
 const ls=rows.flatMap(r=>r.lines).filter(l=>subject==='All'||l.subject===subject)
 const lineMap=new Map(ls.map(l=>[l.id,l]))
 const lines=[...lineMap.values()], orders=new Set(lines.map(l=>l.orderId)).size, revenue=lines.reduce((s,l)=>s+l.allocated,0)
 const buyers=rows.filter(r=>r.lines.some(l=>subject==='All'||l.subject===subject))
 return {customers:unique(buyers),orders,lines:lines.length,enrollments:new Set(lines.map(l=>l.enrollmentId)).size,revenue,aov:div(revenue,orders),repeat:div(unique(buyers.filter(r=>new Set(r.lines.map(l=>l.orderId)).size>1)),unique(buyers))}
}
export type Exit='returned'|'graduated'|'non-returning'
export function classifyExit(l:Learner,nextYear:number,returned:boolean):Exit{
 if(!eligible(l,nextYear))return 'graduated'
 return returned?'returned':'non-returning'
}
export function cohortMetrics(all:Journey[],f:Filters){
 const current=all.filter(r=>matches(r,f)&&paid(r)), previous=all.filter(r=>r.year===f.year-1&&matches(r,{...f,grade:'All',level:'All'},false)&&paid(r))
 // For grade/level slices, follow the same students into the selected current grade, not the prior grade.
 const prev=previous.filter(r=>(f.grade==='All'||String(r.grade+1)===f.grade)&&(f.level==='All'||levelAt(r.grade+1)===f.level))
 const currIds=new Set(current.map(r=>r.learner.id)), prevIds=new Set(prev.map(r=>r.learner.id)), olderIds=new Set(all.filter(r=>r.year<f.year-1&&paid(r)).map(r=>r.learner.id))
 const exits=prev.map(r=>classifyExit(r.learner,f.year,currIds.has(r.learner.id)))
 const graduated=exits.filter(x=>x==='graduated').length, retained=exits.filter(x=>x==='returned').length, nonreturn=exits.filter(x=>x==='non-returning').length
 const returning=current.filter(r=>prevIds.has(r.learner.id)).length
 const reactivated=current.filter(r=>!prevIds.has(r.learner.id)&&olderIds.has(r.learner.id)).length
 return {...totals(current,f.subject),newCustomers:current.length-returning-reactivated,returning,reactivated,graduated,nonreturn,retained,eligiblePrior:retained+nonreturn,retention:div(retained,retained+nonreturn)}
}
export function retentionCell(all:Journey[],base:Journey[],year:number){
 const ids=new Set(all.filter(r=>r.year===year&&paid(r)).map(r=>r.learner.id))
 const atRisk=base.filter(r=>eligible(r.learner,year))
 const returned=atRisk.filter(r=>ids.has(r.learner.id)).length
 return {returned,eligible:atRisk.length,rate:div(returned,atRisk.length)}
}
export function funnel(rows:Journey[],stages:readonly Stage[]=STAGES,window=30,subject='All'){
 // Closed ordered funnel: first selected stage anchors the window. A user reaches stage only if every selected predecessor occurred in order.
 const byId=new Map(rows.map(r=>[r.learner.id,r]))
 let prior=[...byId.values()]
 return stages.map((stage,i)=>{
  const before=prior.length
  prior=prior.filter(r=>{const t=r.events[stage],start=r.events[stages[0]],prev=i?r.events[stages[i-1]]:start; return t!==undefined&&start!==undefined&&prev!==undefined&&t>=prev&&t-start<=window})
  const times=i?prior.map(r=>r.events[stage]!-r.events[stages[i-1]]!):[]
  const sales=STAGES.indexOf(stage)>=STAGES.indexOf('Paid Enrollment')?totals(prior.map(r=>r.events['Repeat Purchase']!==undefined&&r.events['Repeat Purchase']!-r.events[stages[0]]!>window?{...r,lines:r.lines.filter(l=>l.orderId.endsWith('-0'))}:r),subject):null
  return {stage,count:prior.length,conversion:i?div(prior.length,before):null,dropOff:i?div(before-prior.length,before):null,days:times.length?times.reduce((s,x)=>s+x,0)/times.length:null,revenue:sales?.revenue??0,orders:sales?.orders??0,enrollments:sales?.enrollments??0,orderLines:sales?.lines??0}
 })
}
export function schoolMetrics(all:Journey[],f:Filters){
 return schools.filter(s=>s.kind==='school'&&(f.school==='All'||f.school===s.id)&&(f.region==='All'||f.region===s.region)).map(s=>{
  const sf={...f,school:s.id}, rows=all.filter(r=>matches(r,sf)), current=totals(rows,f.subject), previous=totals(all.filter(r=>matches(r,{...sf,year:f.year-1})),f.subject)
  const grades=Array.from({length:12},(_,i)=>i+1).filter(g=>(f.grade==='All'||+f.grade===g)&&(f.level==='All'||levelAt(g)===f.level)&&(f.admission==='All'||f.admission==='DEK'+(f.year+544-2500+12-g)))
  // Population covers all students, not subject-specific intent, channels or campaigns. Unsupported subsegment denominators remain unknown.
  const comparable=[f.subject,f.portfolio,f.segment,f.product,f.packageId,f.campaign,f.channel].every(x=>x==='All')
  const pop=s.population&&comparable?grades.reduce((n,g)=>n+s.population![g-1],0):null
  const penetration=pop!==null&&current.customers<=pop?div(current.customers,pop):null
  const unreached=penetration!==null?pop!-current.customers:null
  const retention=cohortMetrics(all,sf)
  return {...s,...current,eligiblePopulation:pop,penetration,unreached,growth:previous.revenue?current.revenue/previous.revenue-1:null,conversion:div(current.customers,unique(rows.filter(r=>r.events.Lead!==undefined))),retention:retention.retention,acquisition:retention.newCustomers}
 })
}
