export type Domain='Cell biology'|'Genetics'|'Physiology'|'Ecology'|'Evolution'|'Number & algebra'|'Geometry'|'Data & probability'
export type TestSubject='Biology'|'Mathematics'
export type Pool='baseline'|'reassessment'|'mock'
export type Item={id:string;subject:TestSubject;grade:string;domain:Domain;skill:string;objective:string;type:'multiple-choice';prompt:string;options:string[];correct:number;explanation:string;a:number;b:number;calibration:'Seeded · not empirically calibrated';pool:Pool}
export type Response={itemId:string;correct:boolean;answer:number;seconds:number}
export const BIO_DOMAINS:Domain[]=['Cell biology','Genetics','Physiology','Ecology','Evolution']
export const MATH_DOMAINS:Domain[]=['Number & algebra','Geometry','Data & probability']
type Question=[string,string,string,string,string] // prompt, correct, distractor, distractor, explanation
const bank:Record<Domain,Question[]>={
'Cell biology':[
['Which organelle generates most ATP during aerobic respiration?','Mitochondrion','Golgi apparatus','Lysosome','Oxidative phosphorylation occurs at the inner mitochondrial membrane.'],
['A cell placed in a hypotonic solution gains water. Which process explains this?','Osmosis','Active transport','Exocytosis','Water moves across a selectively permeable membrane toward greater solute concentration.'],
['Which structure directly assembles amino acids into a polypeptide?','Ribosome','Centrosome','Nucleus','Ribosomes translate mRNA into polypeptides.'],
['An inhibitor blocks the sodium-potassium pump. Which property is affected first?','Ion gradients','DNA sequence','Cell wall thickness','The pump uses ATP to maintain sodium and potassium gradients.'],
['A membrane protein binds glucose and moves it down its gradient. What mechanism is this?','Facilitated diffusion','Primary active transport','Phagocytosis','Carrier-mediated movement down a gradient does not require direct ATP input.'],
['Which event occurs during S phase?','DNA replication','Chromosome separation','Cytokinesis','The genome is duplicated in S phase.'],
['Why do microvilli benefit an intestinal epithelial cell?','Increase surface area','Decrease cell volume','Stop diffusion','Greater membrane surface supports absorption.'],
['A secretion protein is synthesized where?','Rough ER-associated ribosomes','Smooth ER lumen','Mitochondrial matrix','Secreted proteins enter the rough endoplasmic reticulum during translation.'],
['Which feature is shared by bacteria and animal cells?','Ribosomes','Membrane-bound nucleus','Mitochondria','Both have ribosomes for protein synthesis.'],
['Which change would slow enzyme activity at very high temperatures?','Protein denaturation','Increased substrate binding forever','DNA replication','Heat can disrupt enzyme tertiary structure.']],
'Genetics':[
['Two heterozygous plants (Aa × Aa) are crossed. Probability of aa?','25%','50%','75%','The Punnett square has one aa outcome among four.'],
['A mutation changes a codon without changing its amino acid. What type?','Silent','Frameshift','Nonsense','The genetic code is redundant.'],
['What separates during meiosis I?','Homologous chromosomes','Sister chromatids only','Nucleotides','Meiosis I separates homologs.'],
['A parent has genotype AO and another BO. Possible child blood type?','AB','Only O','Only A','One A allele and one B allele can be inherited.'],
['A recessive X-linked allele occurs in a male with one X chromosome. What follows?','The allele is expressed','A second copy is required','It cannot be inherited','An XY male is hemizygous for most X-linked loci.'],
['Which molecule carries a codon sequence from DNA to a ribosome?','mRNA','tRNA','Lipids','Messenger RNA carries the coding sequence.'],
['What produces novel allele combinations during prophase I?','Crossing over','Binary fission','Translation','Exchange between homologous chromosomes creates recombinants.'],
['A change inserts one base into a coding region. Likely effect?','Frameshift','Always silent','No change downstream','A single insertion changes subsequent codon grouping.'],
['A heterozygote displays both parental phenotypes simultaneously. This is?','Codominance','Complete dominance','Polygenic inheritance','Both allele products are expressed in codominance.'],
['DNA template strand ends in TAC. Complementary mRNA triplet?','AUG','TAC','UAC','RNA pairs A with T, U with A, G with C.']],
'Physiology':[
['Which hormone lowers blood glucose after a meal?','Insulin','Glucagon','Adrenaline','Insulin promotes glucose uptake and storage.'],
['Where does gas exchange occur in human lungs?','Alveoli','Trachea','Diaphragm','Thin alveolar walls permit diffusion into capillaries.'],
['Which vessel carries oxygenated blood from lungs to the heart?','Pulmonary vein','Pulmonary artery','Vena cava','Pulmonary veins return oxygenated blood to the left atrium.'],
['During dehydration, increased ADH primarily increases what?','Water reabsorption','Glucose secretion','Bile production','ADH increases collecting duct water permeability.'],
['What initiates skeletal muscle contraction at the sarcomere?','Calcium binds troponin','Insulin binds actin','Sodium binds myosin heads','Calcium exposes actin binding sites via troponin.'],
['Which digestive enzyme begins starch breakdown in the mouth?','Amylase','Pepsin','Lipase','Salivary amylase hydrolyzes starch.'],
['What happens to pupil diameter in bright light?','Constricts','Dilates','Remains fixed','The iris constricts the pupil to reduce incoming light.'],
['Why do capillaries have thin walls?','Short diffusion distance','Prevent all exchange','Increase blood pressure','Thin endothelium facilitates material exchange.'],
['After exercise, breathing rate rises to help remove what?','Carbon dioxide','Hemoglobin','Glycogen','Ventilation supports CO₂ elimination and pH regulation.'],
['What is the nephron process moving filtrate components back to blood?','Reabsorption','Filtration only','Secretion into filtrate','Reabsorption returns useful substances and water to the blood.']],
'Ecology':[
['Energy available typically decreases at higher trophic levels because?','Energy is lost as heat and metabolism','Consumers create energy','Producers consume all oxygen','Metabolism dissipates much energy before transfer.'],
['Which interaction benefits both species?','Mutualism','Predation','Parasitism','Mutualism provides a net benefit to both partners.'],
['What does carrying capacity describe?','Population size an environment can support','Maximum individual body mass','Number of trophic levels','Resource limitations bound sustainable population size.'],
['Removing a top predator increases herbivores and reduces plants. This is?','Trophic cascade','Genetic drift','Succession only','Indirect effects propagate across trophic levels.'],
['Which process converts atmospheric N₂ into usable nitrogen compounds?','Nitrogen fixation','Denitrification','Respiration','Fixing microbes convert nitrogen gas into biologically available forms.'],
['Two species use the same limited resource. What interaction?','Competition','Commensalism','Mutualism','Both species compete for shared limiting resources.'],
['Which measure counts the number of species present?','Species richness','Biomass','Net productivity','Richness is the number of distinct species.'],
['A newly exposed lava flow develops a community over time. What process?','Primary succession','Secondary succession after soil remains','Artificial selection','Primary succession starts without developed soil.'],
['Which organisms usually introduce new organic energy into a food web?','Primary producers','Decomposers only','Carnivores','Photosynthetic or chemosynthetic producers fix energy.'],
['When nutrients cause excessive algal growth, oxygen may drop because?','Decomposition consumes oxygen','Algae stop all respiration','Nitrogen turns into oxygen','Microbial decomposition of biomass consumes dissolved oxygen.']],
'Evolution':[
['Natural selection directly acts on which variation?','Heritable phenotypic variation','Acquired wishes','All mutations equally','Differential reproduction of heritable phenotypes changes allele frequencies.'],
['A small isolated population loses an allele by chance. What process?','Genetic drift','Directional selection necessarily','Gene flow','Random sampling can change allele frequencies in small populations.'],
['What is gene flow?','Movement of alleles between populations','Movement of proteins within cells','Creation of new species instantly','Migration and reproduction can transfer alleles.'],
['Similar limb bone arrangements in whales and bats indicate?','Homology','Convergence only','Identical lifestyles','Shared underlying structures indicate common ancestry.'],
['A population becomes resistant after repeated exposure to a drug. Why?','Resistant variants reproduce more','Every individual learns to mutate','Drug creates identical directed mutations','Selection increases the frequency of resistance variants.'],
['Which event most directly promotes allopatric speciation?','Geographic separation','Random mating across populations','Identical selection everywhere','Barriers reduce gene flow and permit divergence.'],
['A founder group colonizes an island. Why may allele frequencies differ?','Sampling variation','Evolution stops','All founders have identical genomes','Founder effects arise from sampling a limited gene pool.'],
['Which is evidence of common ancestry?','Shared homologous DNA sequences','Identical habitat alone','Equal body mass','Sequence similarity can reflect descent with modification.'],
['What is fitness in evolutionary terms?','Relative reproductive success','Physical strength only','Length of life only','Fitness relates to genetic contribution to subsequent generations.'],
['In stabilizing selection, which phenotypes are favored?','Intermediate','Both extremes exclusively','Only new mutations','Intermediate phenotypes have higher relative fitness.']],
'Number & algebra':[
['Solve 3x + 5 = 20.','5','7','15','Subtract 5 and divide by 3.'],['What is 15% of 80?','12','8','15','0.15 × 80 = 12.'],['Simplify 2(x+3) − x.','x+6','x+3','3x+6','Distribute and combine like terms.'],['If y=2x−1, find y when x=4.','7','9','3','Substitution gives 8−1.'],['Which number is a solution to x²=49?','−7','24.5','−49','Both 7 and −7 square to 49.'],['Solve 5x−2=18.','4','3','5','Add 2 then divide by 5.'],['What is 3/4 + 1/8?','7/8','4/12','4/8','Use common denominator 8.'],['If a+b=10 and a=4, b equals?','6','14','2.5','Subtract 4 from 10.'],['Factor x²−9.','(x−3)(x+3)','(x−9)(x+1)','(x−3)²','Difference of squares.'],['A price rises from 100 to 125. Percentage increase?','25%','20%','125%','Increase divided by original price.']],
'Geometry':[
['Area of a triangle with base 12 and height 5?','30','60','17','Area = half base × height.'],['A right triangle has legs 6 and 8. Hypotenuse?','10','14','7','Use the Pythagorean theorem.'],['Angles in a triangle sum to?','180°','90°','360°','Euclidean triangle interior angles total 180°.'],['A circle has radius 3. Area?','9π','6π','3π','Area = πr².'],['Scale factor is 3. Area scales by?','9','3','6','Area scales by the square of linear factor.'],['Perimeter of rectangle 7 by 4?','22','28','11','Twice the sum of sides.'],['Parallel lines cut by a transversal have corresponding angles that are?','Equal','Always complementary','Always right','Corresponding angles are equal for parallel lines.'],['Volume of a cube of side 4?','64','16','12','Volume = side cubed.'],['Circumference of radius 5 circle?','10π','25π','5π','Circumference = 2πr.'],['A triangle has two angles 45° and 65°. Third?','70°','110°','80°','180−45−65=70.']],
'Data & probability':[
['Mean of 2, 4, 9?','5','4','6','Sum 15 divided by 3.'],['Median of 3, 8, 10, 12, 20?','10','8','12','Middle ordered observation.'],['A fair die rolls 6. Probability?','1/6','1/3','1/2','One favorable outcome of six.'],['Probability of two heads in two fair independent flips?','1/4','1/2','1','Multiply independent probabilities.'],['Adding a very large outlier usually changes which more?','Mean','Median','Mode always','Mean is sensitive to extreme values.'],['Range of 5, 7, 9, 14?','9','14','7','Maximum minus minimum.'],['Bag has 3 red and 2 blue balls. Probability of red?','3/5','2/3','1/5','Three of five equally likely balls.'],['Which graph best shows a continuous distribution?','Histogram','Pie chart always','Route map','Histogram groups numeric observations into intervals.'],['If all observations increase by 3, mean changes by?','+3','Unchanged','Triples','Mean shifts by the same constant.'],['A coin flipped 10 times gives 7 heads. Observed relative frequency?','0.7','0.3','7','Heads divided by total trials.']]
}
export const items:Item[]=Object.entries(bank).flatMap(([d,questions],domainIndex)=>questions.map((q,i)=>{
 const correct=(i+domainIndex)%3, options=[q[2],q[3]];options.splice(correct,0,q[1])
 return {id:`ITEM-${domainIndex+1}-${i+1}`,subject:domainIndex<5?'Biology':'Mathematics',grade:'Upper Secondary',domain:d as Domain,skill:d,objective:q[4],type:'multiple-choice',prompt:q[0],options,correct,explanation:q[4],a:0.9+((i+domainIndex)%5)*.18,b:[-1.4,-.7,0,.65,1.3,-.9,.1,.9,-.4,.6][i],calibration:'Seeded · not empirically calibrated',pool:i<5?'baseline':i<8?'reassessment':'mock'}
}))
export const probability=(theta:number,a:number,b:number)=>1/(1+Math.exp(-Math.max(-700,Math.min(700,a*(theta-b)))))
export const information=(theta:number,item:Item)=>{const p=probability(theta,item.a,item.b);return item.a*item.a*p*(1-p)}
export function estimate(responses:Response[],bank:Item[]=items){
 const pairs=responses.map(r=>({r,item:bank.find(q=>q.id===r.itemId)})).filter((x):x is {r:Response;item:Item}=>!!x.item)
 let theta=0
 // Normal(0,1) log-prior; strictly concave MAP objective, bounded Newton steps.
 for(let j=0;j<60;j++){
  let gradient=-theta, curvature=1
  for(const {r,item} of pairs){const p=probability(theta,item.a,item.b);gradient+=item.a*((r.correct?1:0)-p);curvature+=information(theta,item)}
  const step=Math.max(-1,Math.min(1,gradient/curvature));theta+=step;if(Math.abs(step)<1e-9)break
 }
 const se=1/Math.sqrt(1+pairs.reduce((n,x)=>n+information(theta,x.item),0))
 return {theta,se,n:pairs.length,raw:pairs.filter(x=>x.r.correct).length}
}
export const domainsFor=(s:TestSubject)=>s==='Biology'?BIO_DOMAINS:MATH_DOMAINS
export const MIN_DOMAIN=3
export const TARGET=.5
export function diagnosis(responses:Response[],subject:TestSubject){
 return domainsFor(subject).map(domain=>{
  const est=estimate(responses.filter(r=>items.find(q=>q.id===r.itemId)?.domain===domain))
  const state=est.n<MIN_DOMAIN?'More assessment needed':est.theta+.84*est.se<TARGET?'Requires reinforcement':est.theta-.84*est.se>=TARGET?'Sufficient readiness':'More assessment needed'
  return {domain,...est,state}
 })
}
export function selectItem(responses:Response[],subject:TestSubject,pool:Pool,mode:'adaptive'|'fixed'){
 const domainScores=diagnosis(responses,subject),est=estimate(responses),max=pool==='mock'?domainsFor(subject).length*2:pool==='reassessment'?domainsFor(subject).length*3:domainsFor(subject).length*4
 const covered=domainScores.every(d=>d.n>=MIN_DOMAIN)
 if(responses.length>=max||(pool==='baseline'&&mode==='adaptive'&&covered&&est.se<=.38))return null
 const candidates=items.filter(q=>q.subject===subject&&q.pool===pool&&!responses.some(r=>r.itemId===q.id))
 if(mode==='fixed'||pool==='mock')return candidates.sort((a,b)=>+a.id.split('-')[2]- +b.id.split('-')[2]||a.id.localeCompare(b.id))[0]??null
 const min=Math.min(...domainScores.map(d=>d.n))
 const scoped=min<MIN_DOMAIN?candidates.filter(q=>domainScores.find(d=>d.domain===q.domain)?.n===min):candidates
 // Expected Fisher information; coverage first, balance exposure to easy/hard items.
 const easy=responses.filter(r=>(items.find(q=>q.id===r.itemId)?.b??0)<0).length
 const balance=(q:Item)=>Math.abs(easy+(q.b<0?1:0)-(responses.length+1)/2)*.035
 return [...scoped].sort((a,b)=>(information(est.theta,b)-balance(b))-(information(est.theta,a)-balance(a))||a.id.localeCompare(b.id))[0]??null
}
