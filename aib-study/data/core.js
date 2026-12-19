(() => {
'use strict';
const guide='https://docs.aws.amazon.com/pdfs/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01.pdf';
const sources={
  guide,
  bedrock:'https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html',
  rag:'https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html',
  guard:'https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-how.html',
  guardPii:'https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-sensitive-filters.html',
  comprehend:'https://docs.aws.amazon.com/comprehend/latest/dg/how-pii.html',
  macie:'https://docs.aws.amazon.com/macie/latest/user/what-is-macie.html',
  budgets:'https://docs.aws.amazon.com/cost-management/latest/userguide/budget-methods.html',
  serviceCatalog:'https://docs.aws.amazon.com/servicecatalog/latest/adminguide/introduction.html',
  sage:'https://docs.aws.amazon.com/sagemaker/latest/dg/how-it-works-mlconcepts.html',
  quick:'https://docs.aws.amazon.com/quick/latest/userguide/what-is.html',
  caf:'https://docs.aws.amazon.com/whitepapers/latest/overview-aws-cloud-adoption-framework/business-perspective.html',
  lens:'https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/responsible-ai-lens.html',
  shared:'https://aws.amazon.com/compliance/shared-responsibility-model/',
  calc:'https://calculator.aws/',
  cost:'https://docs.aws.amazon.com/cost-management/latest/userguide/ce-what-is.html',
  market:'https://aws.amazon.com/marketplace/',
  iso42001:'https://www.iso.org/standard/42001',
  iso23053:'https://www.iso.org/standard/74438.html',
  multiagent:'https://docs.aws.amazon.com/bedrock/latest/userguide/agents-multi-agent-collaboration.html',
  serviceTerms:'https://aws.amazon.com/service-terms/',
  bedrockFaq:'https://aws.amazon.com/bedrock/faqs/',
  whatml:'https://aws.amazon.com/what-is/machine-learning/',
  structured:'https://aws.amazon.com/compare/the-difference-between-structured-data-and-unstructured-data/',
  leak:'https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler-analyses.html',
  agents:'https://aws.amazon.com/what-is/ai-agents/',
  monitor:'https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor.html',
  prompt:'https://aws.amazon.com/what-is/prompt-engineering/',
  ragWhat:'https://aws.amazon.com/what-is/retrieval-augmented-generation/',
  needAi:'https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/raiuc01-bp02.html',
  problem:'https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/raiuc01-bp01.html',
  dataRep:'https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/raidp02-bp01.html',
  baseline:'https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/rairc04-bp01.html',
  tradeoff:'https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/raibr04-bp02.html',
  riskLevel:'https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/raibr03-bp03.html',
  oversight:'https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/raiuc04-bp02.html',
  alerts:'https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/raimon01-bp05.html',
  feedback:'https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/raimon02-bp01.html',
  rai:'https://aws.amazon.com/ai/responsible-ai/',
  clarify:'https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-configure-processing-jobs.html',
  biasDrift:'https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-model-monitor-bias-drift.html',
  cafGov:'https://docs.aws.amazon.com/whitepapers/latest/overview-aws-cloud-adoption-framework/governance-perspective.html',
  cafPeople:'https://docs.aws.amazon.com/whitepapers/latest/overview-aws-cloud-adoption-framework/people-perspective.html',
  cafJourney:'https://docs.aws.amazon.com/whitepapers/latest/overview-aws-cloud-adoption-framework/your-cloud-transformation-journey.html',
  cafOps:'https://docs.aws.amazon.com/whitepapers/latest/overview-aws-cloud-adoption-framework/operations-perspective.html',
  dataGov:'https://aws.amazon.com/what-is/data-governance/',
  mlops:'https://aws.amazon.com/what-is/mlops/',
  scoping:'https://aws.amazon.com/ai/security/generative-ai-scoping-matrix/',
  approve:'https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/raiuc05-bp01.html',
  reeval:'https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/raier01-bp03.html',
  brData:'https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html',
  guardCf:'https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-content-filters-overview.html',
  denied:'https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-denied-topics.html',
  silos:'https://aws.amazon.com/what-is/data-silos/',
  bedrockPricing:'https://aws.amazon.com/bedrock/pricing/',
  label:'https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/raidp02-bp03.html',
  isoFaq:'https://aws.amazon.com/compliance/iso-42001-faqs/',
  custom:'https://docs.aws.amazon.com/bedrock/latest/userguide/custom-models.html',
  guardGr:'https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-contextual-grounding-check.html'
};
const bank=[];
function add(id,task,source,stem,choices,correctCount){
  if(!sources[source]||!Array.isArray(choices)||choices.length!==({1:4,2:5,3:6})[correctCount])throw Error(id);
  const parsed=choices.map(v=>{const pos=v.indexOf('|');if(pos<0)throw Error(id);return {text:v.slice(0,pos),note:v.slice(pos+1)}});
  let seed=0;for(const ch of id)seed=(seed*31+ch.charCodeAt(0))>>>0;
  const order=parsed.map((_,i)=>i);
  for(let i=order.length-1;i>0;i--){seed=(1664525*seed+1013904223)>>>0;const j=seed%(i+1);[order[i],order[j]]=[order[j],order[i]]}
  const options=order.map((n,i)=>({id:'o'+i,text:parsed[n].text,note:parsed[n].note}));
  bank.push({
    id,domain:({F:'fundamentals',S:'strategy',G:'governance',T:'transformation'})[id[0]],
    skill:task,stem,options,correct:order.map((n,i)=>n<correctCount?'o'+i:null).filter(Boolean),
    source:sources[source],sources:[...new Set([sources[source],guide])],guide,
    review:parsed.slice(0,correctCount).map(x=>x.text+'。'+x.note).join(' ')
  });
}
window.AIB_Q=(id,task,source,stem,choices)=>add(id,task,source,stem,choices,1);
window.AIB_M=(id,task,source,stem,choices)=>add(id,task,source,stem,choices,2);
window.AIB_M3=(id,task,source,stem,choices)=>add(id,task,source,stem,choices,3);
window.AIB_BANK=bank;
window.AIB_SOURCES=sources;
})();
