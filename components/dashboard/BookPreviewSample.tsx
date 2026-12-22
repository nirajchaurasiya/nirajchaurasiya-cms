"use client";
import { useState } from "react";
import WritingComposer from "./WritingComposer";
import SpecializedContentFields from "./SpecializedContentFields";
import { type WritingBlock } from "./writingBlocks";

export default function BookPreviewSample() {
 const [title,setTitle]=useState("Structures of Agency");
 const [summary,setSummary]=useState("A sample reading journal about intentions, planning, and agency.");
 const [details,setDetails]=useState<Record<string,unknown>>({
   author:"Michael E. Bratman",status:"Currently reading",
   centralQuestion:"What makes an action part of my agency?",
   whyEntered:"Sample entry: I want to connect the study of planning and intention to questions about human agency.",
   currentReflection:"Sample reflection: A plan is more than a prediction about what I will do.",
   threads:["Agency","Planning"],openQuestions:["How do intentions coordinate decisions over time?"],
   reflections:[{id:"sample-reflection",date:"2026-12-22",title:"Sample reading session",body:"A place to keep dated notes without losing previous reflections."}]
 });
 const [description,setDescription]=useState("");
 const [tags,setTags]=useState("Philosophy, Agency");
 const [blocks,setBlocks]=useState<WritingBlock[]>([
   {id:"chapter-heading",kind:"heading",text:"Chapter notes"},
   {id:"chapter-note",kind:"paragraph",text:"This is illustrative sample text, not a transcription of the book or a note authored by Niraj."},
   {id:"sample-question",kind:"quote",text:"How does a future intention shape present action?"},
   {id:"next",kind:"list",text:"Read the argument\nWrite a counterexample\nRevisit the central question"}
 ]);
 return <div className="dashboard-shell">
   <aside className="dashboard-sidebar"><strong>NC · Private CMS</strong><nav><span>Overview</span><span>Content</span><span>Books</span><span>Writing</span></nav></aside>
   <main className="dashboard-main">
     <header className="dashboard-header"><div><p className="dashboard-eyebrow">Preview · Books only</p><h1>Books reading journal</h1><p>Interactive sample. No database access, saves or publishing.</p></div></header>
     <div className="content-editor">
       <WritingComposer mode="book" title={title} summary={summary} eyebrow="Conversation Across Times" tags={tags}
         details={details} blocks={blocks} bookDescription={description} onTitleChange={setTitle} onSummaryChange={setSummary} onBlocksChange={setBlocks}
         bookFields={<><label><span>Book description / opening context</span><textarea value={description} onChange={e=>setDescription(e.target.value)} rows={4}/></label><SpecializedContentFields type="BOOK" slug="structures-of-agency" value={details} onChange={setDetails}/></>}
         settings={<><label><span>Content type</span><input readOnly value="Book"/></label><label><span>Topics</span><input value={tags} onChange={e=>setTags(e.target.value)}/></label></>}
       />
       <p>Sample only. The authenticated CMS retains the existing draft revision and publication controls.</p>
     </div>
   </main>
 </div>;
}
