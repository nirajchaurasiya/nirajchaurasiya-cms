"use client";

import { useState } from "react";
import WritingComposer from "./WritingComposer";
import SpecializedContentFields from "./SpecializedContentFields";

const initialSections = [
  {
    "id": "section-1",
    "heading": "The question began with Kahneman",
    "body": "My first reading session began with Daniel Kahneman’s book Thinking, Fast and Slow.\n\nWhile reading about regret, one idea caught my attention. People often regret imagining that event B might have happened if they had chosen Y instead of X.\n\nIt made me wonder, from a cognitive-science perspective, why people feel regret at all.\n\nI imagined two intelligent systems and began asking why simulating the “would-have-happened” part might make one system feel regret while apparently not doing so in the other.",
    "points": ""
  },
  {
    "id": "1cbca4a0-9090-49e6-bb4c-7770eec986e6",
    "heading": "System H — the human system",
    "body": "Imagine an intelligent system H: a human.\n\nThe system concludes that the profitability of an outcome might have increased by 12 percent if it had chosen differently.\n\nIt simulates the alternative outcome and experiences regret.",
    "points": "An event happens\nThe system imagines an alternative\nIt compares the imagined outcome with reality\nIt learns from the alternative and updates its model\nIt feels regret about the alternative"
  },
  {
    "id": "960a38be-74ac-4978-97e9-79e608306c17",
    "heading": "A possible five-stage chain",
    "body": "This led me to map a chain of five events that may participate in regret.\n\nThe first four stages seem computationally describable. The fifth introduces something different: the subjective feeling associated with the comparison.",
    "points": "Event\nAlternative simulation\nComparison\nLearning and model update\nExperienced regret"
  },
  {
    "id": "48af5d67-be73-4901-b5ad-4f1a0ca71f8d",
    "heading": "System A — the artificial system",
    "body": "Now consider system A: an artificial intelligent system.\n\nIt goes through a similar event and estimates that the probability of success might have increased by 12 percent if it had chosen a different action.\n\nThe causal chain initially appears similar. An event occurs. The system simulates an alternative, compares the imagined result with reality, and updates its model.\n\nBut there is no established fifth step.\n\nAccording to our current understanding, the process appears to stop at model updating. We describe system A as computing an update rather than experiencing regret.",
    "points": "An event happens\nThe system simulates an alternative\nIt compares the alternative with the observed result\nIt updates its model\nNo established subjective experience of regret"
  },
  {
    "id": "e98ea2c8-91b9-4436-a79e-77308998ba7e",
    "heading": "The missing variable",
    "body": "The difference between the two systems may involve a variable that causes the feeling of regret in one system while apparently not doing so in the other.\n\nThat variable is what I am currently missing.\n\nThe systems may perform structurally similar counterfactual operations while differing in whether those operations are accompanied by subjective experience.",
    "points": ""
  },
  {
    "id": "f7196cfc-3073-47ca-9cca-aa7e05102978",
    "heading": "Does consciousness explain the gap?",
    "body": "While thinking about the missing variable, I remembered a term someone had asked me about the previous day: consciousness.\n\nBut what is consciousness?\n\nIts definition may itself be multilayered. Even if consciousness is relevant, simply naming it does not explain the mechanism producing regret.\n\nStill, it led me to consider whether cognition could generate the first four stages while consciousness contributes the felt quality of the fifth.\n\nThis is only an initial possibility, not a conclusion.",
    "points": ""
  },
  {
    "id": "a60cde4f-fddf-458f-924b-cf93951f909a",
    "heading": "“I know I don’t know”",
    "body": "I then remembered the Socratic statement: “I know that I do not know.”\n\nThe “I do not know” part is familiar. People say it regularly.\n\nThe unusual part is “I know.”\n\nKnowing that one does not know may require a system to represent and examine its own knowledge state. That suggests metacognition and perhaps some level of conscious awareness.\n\nA machine may be able to report uncertainty or represent a confidence value. The harder question is whether representing uncertainty is equivalent to experiencing the awareness of not knowing.",
    "points": ""
  },
  {
    "id": "aef70fa1-bce8-459c-8ab9-5155e0a16675",
    "heading": "What does it mean to feel?",
    "body": "This led me to a more difficult set of questions.",
    "points": "What does it mean when I say that I feel?\nWhat evidence would convince us that a system actually felt regret rather than merely computed an update?\nCould regret emerge from cognition without requiring consciousness?\nCould an artificial system behave as though it regrets without having subjective experience?\nWhat observation could distinguish simulation from feeling?"
  },
  {
    "id": "884e5c0f-fcdf-4656-a531-0a6fd9a65168",
    "heading": "Regret at an intersection",
    "body": "I am beginning to wonder whether regret sits at the intersection of cognition, cognitive processes, metacognition, counterfactual simulation, self-representation, and consciousness.\n\nA system may need to simulate an alternative, evaluate the difference, connect the alternative to its own earlier action, and represent that difference as personally meaningful.\n\nThe computation alone may not explain why the comparison hurts.\n\nBut naming consciousness as the answer does not yet explain the missing mechanism either.",
    "points": ""
  },
  {
    "id": "775657a3-30ce-4e4f-bc77-2a7d0c13e859",
    "heading": "Why this question matters to my work",
    "body": "I have always been fascinated by how intelligent systems learn, reason, evaluate, simulate, and predict when truth is not directly accessible.\n\nRegret introduces another layer.\n\nIt asks not only how a system updates after comparing reality with an imagined alternative, but whether and how that comparison becomes an experience.",
    "points": ""
  },
  {
    "id": "fe2d63f2-a7a7-441b-8c9a-2127762de36f",
    "heading": "Version 0.1",
    "body": "This is the first public exploration of the question.\n\nIt was written after reading Thinking, Fast and Slow by Daniel Kahneman.\n\nThe essay captures an initial hypothesis rather than a conclusion. The distinctions among cognition, metacognition, consciousness, counterfactual learning, and subjective experience remain unresolved.\n\n— Building systems under uncertainty",
    "points": ""
  }
];

export default function PreviewSample() {
  const [title,setTitle]=useState("When Does Simulation Become Regret?");
  const [summary,setSummary]=useState("An initial exploration of why humans may experience regret after simulating a better alternative, while an artificial system may perform a similar counterfactual update without an established subjective feeling.");
  const [description,setDescription]=useState("Two intelligent systems can simulate an alternative outcome, compare it with reality, and update their models. Why might one experience regret while the other merely computes an update?");
  const [sections,setSections]=useState(initialSections);
  const [eyebrow,setEyebrow]=useState("Cognition · Counterfactual Simulation · Consciousness");
  const [details,setDetails]=useState<Record<string,unknown>>({"category": "Essay", "readingTime": "3 min read", "centralQuestion": "Why does simulating what could have happened produce the feeling of regret in a human system, while a similar counterfactual update in an artificial system appears to stop at computation?", "externalUrl": "https://medium.com/@nirajtechx/when-does-simulation-become-regret-495cc6ac13d9", "originalPublishedAt": "2026-07-22"});
  const [slug,setSlug]=useState("when-does-simulation-become-regret");
  const [slugEdited,setSlugEdited]=useState(false);
  const [publicPath,setPublicPath]=useState("");
  const [featured,setFeatured]=useState(true);
  function slugify(value: string) {
    return value.trim().toLowerCase().replace(/[^a-z0-9\s-]/g,"").replace(/\s+/g,"-").replace(/-+/g,"-").replace(/^-|-$/g,"");
  }
  function updateTitle(value: string) {
    setTitle(value);
    if (!slugEdited) setSlug(slugify(value));
  }
  const [tags,setTags]=useState("Regret Cognition, Consciousness, Counterfactual, Thinking, Artificial Intelligence, Metacognition, Thinking Fast and Slow, Daniel Kahneman, Simulation, Uncertainty, Version 0.1");
  return <div className="dashboard-shell">
    <aside className="dashboard-sidebar"><strong>NC · Private CMS</strong><nav><span>Overview</span><span>Content</span><span>Writing</span><span>Research</span><span>Projects</span></nav></aside>
    <main className="dashboard-main">
      <header className="dashboard-header"><div><p className="dashboard-eyebrow">Preview · Writing only</p><h1>Writing editor</h1><p>Interactive sample of your published essay. Changes exist only in this tab; there is no database access or publishing.</p></div></header>
      <div className="content-editor">
        <WritingComposer title={title} summary={summary} description={description} eyebrow={eyebrow} tags={tags} sections={sections}
          details={details} onTitleChange={updateTitle} onSummaryChange={setSummary} onDescriptionChange={setDescription}
          onCentralQuestionChange={value=>setDetails(current=>({...current,centralQuestion:value}))}
          onSectionChange={(id,field,value)=>setSections(current=>current.map(s=>s.id===id?{...s,[field]:value}:s))}
          onAddSection={()=>setSections(current=>[...current,{id:crypto.randomUUID(),heading:"",body:"",points:""}])}
          onRemoveSection={id=>setSections(current=>current.length>1?current.filter(s=>s.id!==id):current)}
          onMoveSection={(id,direction)=>setSections(current=>{const i=current.findIndex(s=>s.id===id),j=i+direction;if(i<0||j<0||j>=current.length)return current;const next=[...current];[next[i],next[j]]=[next[j],next[i]];return next;})}
          settings={<>
            <div className="content-editor__two-column">
              <label><span>Content type</span><input readOnly value="Writing" /></label>
              <label><span>Slug</span><input value={slug} onChange={e=>{setSlugEdited(true);setSlug(slugify(e.target.value));}} /></label>
            </div>
            <label><span>Public path</span><input value={publicPath} onChange={e=>setPublicPath(e.target.value)} placeholder={`/writing/${slug}`} /><small>Default: /writing/{slug}. Sample changes are not published.</small></label>
            <label className="content-editor__checkbox"><input type="checkbox" checked={featured} onChange={e=>setFeatured(e.target.checked)} /><span>Feature this entry</span></label>
            <label><span>Eyebrow</span><input value={eyebrow} onChange={e=>setEyebrow(e.target.value)}/></label>
            <label><span>Topics (comma-separated)</span><input value={tags} onChange={e=>setTags(e.target.value)}/></label>
            <SpecializedContentFields type="WRITING" hideWritingCentralQuestion slug={slug} value={details} onChange={setDetails} />
          </>}
        />
        <p>Sample only. In the authenticated CMS, the existing Save new revision and publication controls remain available.</p>
      </div>
    </main>
  </div>;
}


