"use client";

import { useState } from "react";
import WritingComposer from "./WritingComposer";

const initialSections = [
  {id:"sample-one",heading:"The question",body:"Learning may change what a system does. But whether that behavior tells us how it understands the world is a separate question.",points:"Observe the evidence.\nSeparate behavior from interpretation."},
  {id:"sample-two",heading:"What remains uncertain?",body:"This is only a sample essay for testing the editor. Edit any sentence, then use Preview to see your changes.",points:""},
];

export default function PreviewSample() {
  const [title,setTitle]=useState("How minds update");
  const [summary,setSummary]=useState("An illustrative essay about experience and internal representation.");
  const [description,setDescription]=useState("How does an experience become part of the way a system understands the world?");
  const [sections,setSections]=useState(initialSections);
  const [eyebrow,setEyebrow]=useState("Cognition · Learning");
  const [category,setCategory]=useState("Essay");
  const [question,setQuestion]=useState("What can behavior tell us about understanding?");
  const [tags,setTags]=useState("Learning, Cognition");
  return <div className="dashboard-shell">
    <aside className="dashboard-sidebar"><strong>NC · Private CMS</strong><nav><span>Overview</span><span>Content</span><span>Writing</span><span>Research</span><span>Projects</span></nav></aside>
    <main className="dashboard-main">
      <header className="dashboard-header"><div><p className="dashboard-eyebrow">Preview · Writing only</p><h1>Writing editor</h1><p>Interactive sample. Changes exist only in this tab; there is no database access or publishing.</p></div></header>
      <div className="content-editor">
        <WritingComposer title={title} summary={summary} description={description} eyebrow={eyebrow} tags={tags} sections={sections}
          details={{category,centralQuestion:question}} onTitleChange={setTitle} onSummaryChange={setSummary} onDescriptionChange={setDescription}
          onSectionChange={(id,field,value)=>setSections(current=>current.map(s=>s.id===id?{...s,[field]:value}:s))}
          onAddSection={()=>setSections(current=>[...current,{id:crypto.randomUUID(),heading:"",body:"",points:""}])}
          onRemoveSection={id=>setSections(current=>current.length>1?current.filter(s=>s.id!==id):current)}
          onMoveSection={(id,direction)=>setSections(current=>{const i=current.findIndex(s=>s.id===id),j=i+direction;if(i<0||j<0||j>=current.length)return current;const next=[...current];[next[i],next[j]]=[next[j],next[i]];return next;})}
          settings={<>
            <label><span>Eyebrow</span><input value={eyebrow} onChange={e=>setEyebrow(e.target.value)}/></label>
            <label><span>Writing category</span><input value={category} onChange={e=>setCategory(e.target.value)}/></label>
            <label><span>Central question</span><textarea value={question} onChange={e=>setQuestion(e.target.value)}/></label>
            <label><span>Topics</span><input value={tags} onChange={e=>setTags(e.target.value)}/></label>
          </>}
        />
        <p>Sample only. In the authenticated CMS, the existing Save new revision and publication controls remain available.</p>
      </div>
    </main>
  </div>;
}
