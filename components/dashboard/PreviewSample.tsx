"use client";

import { useState } from "react";
import WritingComposer from "./WritingComposer";
import SpecializedContentFields from "./SpecializedContentFields";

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
  const [details,setDetails]=useState<Record<string,unknown>>({category:"Essay",centralQuestion:"What can behavior tell us about understanding?"});
  const [slug,setSlug]=useState("how-minds-update");
  const [slugEdited,setSlugEdited]=useState(false);
  const [publicPath,setPublicPath]=useState("");
  const [featured,setFeatured]=useState(false);
  function slugify(value: string) {
    return value.trim().toLowerCase().replace(/[^a-z0-9\s-]/g,"").replace(/\s+/g,"-").replace(/-+/g,"-").replace(/^-|-$/g,"");
  }
  function updateTitle(value: string) {
    setTitle(value);
    if (!slugEdited) setSlug(slugify(value));
  }
  const [tags,setTags]=useState("Learning, Cognition");
  return <div className="dashboard-shell">
    <aside className="dashboard-sidebar"><strong>NC · Private CMS</strong><nav><span>Overview</span><span>Content</span><span>Writing</span><span>Research</span><span>Projects</span></nav></aside>
    <main className="dashboard-main">
      <header className="dashboard-header"><div><p className="dashboard-eyebrow">Preview · Writing only</p><h1>Writing editor</h1><p>Interactive sample. Changes exist only in this tab; there is no database access or publishing.</p></div></header>
      <div className="content-editor">
        <WritingComposer title={title} summary={summary} description={description} eyebrow={eyebrow} tags={tags} sections={sections}
          details={details} onTitleChange={updateTitle} onSummaryChange={setSummary} onDescriptionChange={setDescription}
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
            <SpecializedContentFields type="WRITING" slug={slug} value={details} onChange={setDetails} />
          </>}
        />
        <p>Sample only. In the authenticated CMS, the existing Save new revision and publication controls remain available.</p>
      </div>
    </main>
  </div>;
}

