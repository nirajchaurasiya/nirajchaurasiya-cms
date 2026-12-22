"use client";
import { useState, type ReactNode } from "react";
import { blockKinds, type BlockKind, type WritingBlock, writingBlockUrl } from "./writingBlocks";
import WritingBlocksView from "./WritingBlocksView";
import styles from "./WritingComposer.module.css";

type Props = {
  mode?: "essay" | "book"; bookFields?: ReactNode; bookDescription?: string;
  title: string; summary: string; eyebrow: string; tags: string;
  details: Record<string, unknown>; blocks: WritingBlock[]; settings: ReactNode;
  onTitleChange: (value: string) => void; onSummaryChange: (value: string) => void;
  onBlocksChange: (blocks: WritingBlock[]) => void;
};
const names:Record<BlockKind,string>={paragraph:"Paragraph",heading:"Heading",quote:"Quote",list:"List",image:"Image",link:"Link"};
const symbols:Record<BlockKind,string>={paragraph:"¶",heading:"H",quote:"❝",list:"≡",image:"▧",link:"↗"};

export default function WritingComposer(p: Props) {
  const isBook=p.mode==="book";
  const detail=(key:string)=>typeof p.details[key]==="string"?String(p.details[key]):"";
  const author=detail("author")||"Author unavailable";
  const status=detail("status")||"In conversation";
  const cover=writingBlockUrl(detail("coverUrl"),true);
  const bookQuestion=detail("centralQuestion")||p.summary;
  const whyEntered=detail("whyEntered")||p.bookDescription||p.summary;
  const currentReflection=detail("currentReflection")||p.bookDescription||p.summary;
  const openQuestions=Array.isArray(p.details.openQuestions)?p.details.openQuestions.filter((q):q is string=>typeof q==="string"):[];
  const reflections=Array.isArray(p.details.reflections)?p.details.reflections.filter((r):r is Record<string,unknown>=>!!r&&typeof r==="object"&&!Array.isArray(r)):[];
  const threads=Array.isArray(p.details.threads)?p.details.threads.filter((q):q is string=>typeof q==="string"):[];
  const [preview,setPreview]=useState(false);
  const [focus,setFocus]=useState(false);
  const [insertAfter,setInsertAfter]=useState<string|null>(null);
  const wordCount=p.blocks.map(b=>b.text).join(" ").trim().split(/\s+/).filter(Boolean).length;
  const readingTime=typeof p.details.readingTime==="string"&&p.details.readingTime||(wordCount?`${Math.max(1,Math.ceil(wordCount/220))} min read`:"0 min read");
  const category=typeof p.details.category==="string"&&p.details.category||"Writing";
  const originalDate=typeof p.details.originalPublishedAt==="string"?p.details.originalPublishedAt:"";
  const originalUrl=writingBlockUrl(typeof p.details.externalUrl==="string"?p.details.externalUrl:undefined);
  function update(id:string, patch:Partial<WritingBlock>) { p.onBlocksChange(p.blocks.map(b=>b.id===id?{...b,...patch}:b)); }
  function add(after:string,kind:BlockKind) {
    const index=after==="start"?0:p.blocks.findIndex(b=>b.id===after)+1;
    const id=crypto.randomUUID();
    const next=[...p.blocks];next.splice(index,0,{id,kind,text:"",...(kind==="image"?{url:"",alt:""}:kind==="link"?{url:""}:{})});
    p.onBlocksChange(next);setInsertAfter(null);
    requestAnimationFrame(()=>document.getElementById(`field-${id}`)?.focus());
  }
  function move(index:number,direction:-1|1) {
    const next=[...p.blocks],target=index+direction;if(target<0||target>=next.length)return;
    [next[index],next[target]]=[next[target],next[index]];p.onBlocksChange(next);setInsertAfter(null);
  }
  function remove(block:WritingBlock) {
    if((block.text||block.url||block.alt)&&!window.confirm("Remove this block from the working draft?"))return;
    p.onBlocksChange(p.blocks.filter(b=>b.id!==block.id));setInsertAfter(null);
  }
  function insertMenu(after:string,label:string) {
    return <div className={styles.insertRow}>
      <button type="button" className={styles.plus} aria-label={label} aria-expanded={insertAfter===after} onClick={()=>setInsertAfter(current=>current===after?null:after)}>＋</button>
      {insertAfter===after&&<div className={styles.insertMenu} role="group" aria-label="Choose block type">{blockKinds.map(kind=><button key={kind} type="button" onClick={()=>add(after,kind)}><span aria-hidden="true">{symbols[kind]}</span>{names[kind]}</button>)}</div>}
    </div>;
  }
  return (
    <section className={styles.composer} data-writing-focus={focus?"true":undefined}>
      <header className={styles.toolbar}>
        <div className={styles.tabs} aria-label="Editor mode">
          <button type="button" aria-pressed={!preview} onClick={()=>setPreview(false)}>Write</button>
          <button type="button" aria-pressed={preview} onClick={()=>{setPreview(true);setInsertAfter(null);}}>Preview</button>
        </div>
        <span className={styles.count}>{wordCount} words · {readingTime}</span>
        <button type="button" className={styles.focus} aria-pressed={focus} onClick={()=>setFocus(!focus)}>{focus?"Show menu":"Hide menu"}</button>
      </header>
      <div className={styles.paper} hidden={preview}>
        <textarea className={styles.title} name="title" rows={1} value={p.title} required maxLength={240} aria-label={isBook?"Book title":"Essay title"} placeholder="Title" onChange={e=>p.onTitleChange(e.target.value.replace(/\r?\n/g," "))}/>
        <textarea className={styles.subtitle} name="summary" value={p.summary} maxLength={1200} rows={2} aria-label={isBook?"Book summary":"Essay summary"} placeholder="Subtitle or short summary…" onChange={e=>p.onSummaryChange(e.target.value)}/>
        <div className={styles.byline}><span>NC</span><div><strong>{isBook?author:"Niraj Kumar Chaurasiya"}</strong><small>Working draft · {isBook?status:readingTime}</small></div></div>
        {isBook&&<details className={styles.bookDetails} open><summary>Book details & reading log</summary><div>{p.bookFields}</div></details>}
        {isBook&&<h2 className={styles.notesLabel}>Reading notes</h2>}
        <p className={styles.hint}>Use + between blocks to add a paragraph, heading, quote, list, image or link. Move any block using ↑ and ↓.</p>
        {insertMenu("start","Add block at beginning")}
        {p.blocks.map((b,index)=>{
          const label=b.role==="central-question"?"Central question":b.role==="opening"?"Opening paragraph":names[b.kind];
          const fieldId=`field-${b.id}`;
          const accessible=`Block ${index+1} ${label}`;
          return <div key={b.id} className={styles.block}>
            <div className={styles.blockTools}>
              <span>{label}</span>
              <button type="button" disabled={index===0} aria-label={`Move block ${index+1} up`} onClick={()=>move(index,-1)}>↑</button>
              <button type="button" disabled={index===p.blocks.length-1} aria-label={`Move block ${index+1} down`} onClick={()=>move(index,1)}>↓</button>
              <button type="button" aria-label={`Remove block ${index+1}`} onClick={()=>remove(b)}>Remove</button>
            </div>
            {b.kind==="heading" ? <input id={fieldId} className={styles.heading} aria-label={accessible} placeholder="Heading" value={b.text} onChange={e=>update(b.id,{text:e.target.value})}/> :
             b.kind==="image" || b.kind==="link" ? <div className={styles.mediaBlock}>
               <label><span>{b.kind==="image"?"Image HTTPS URL":"Destination URL"}</span><input id={fieldId} aria-label={accessible+" URL"} value={b.url??""} placeholder={b.kind==="image"?"https://…/image.jpg":"https://… or /writing/example"} onChange={e=>update(b.id,{url:e.target.value})}/></label>
               {!!b.url&&!writingBlockUrl(b.url,b.kind==="image")&&<small className={styles.warning}>Enter a valid public {b.kind==="image"?"HTTPS image":"HTTP(S) or site-relative"} URL.</small>}
               {b.kind==="image"&&<label><span>Alt text (describe the image)</span><input aria-label={accessible+" alt text"} value={b.alt??""} onChange={e=>update(b.id,{alt:e.target.value})}/></label>}
               <label><span>{b.kind==="image"?"Caption (optional)":"Link text"}</span><input aria-label={accessible+" text"} value={b.text} onChange={e=>update(b.id,{text:e.target.value})}/></label>
             </div> :
             <textarea id={fieldId} className={b.kind==="quote"?styles.blockQuote:b.kind==="list"?styles.blockList:styles.blockParagraph} rows={b.kind==="list"?3:2} aria-label={accessible} placeholder={b.kind==="quote"?"Write your quote…":b.kind==="list"?"One item per line":"Write your thoughts…"} value={b.text} onChange={e=>update(b.id,{text:e.target.value})}/>}
            {insertMenu(b.id,`Add block after ${index+1}`)}
          </div>;
        })}
        {!p.blocks.length&&<p className={styles.hint}>Add your first block above.</p>}
      </div>
      {preview&&<article className={`${styles.paper} ${styles.preview}`} aria-label={isBook?"Unsaved book preview":"Unsaved essay preview"}>
        <div className={styles.kicker}>{p.eyebrow||(isBook?"Conversation Across Times":category)}</div><h1>{p.title||(isBook?"Untitled book":"Untitled essay")}</h1>{p.summary&&<p className={styles.previewSummary}>{p.summary}</p>}
        <div className={styles.byline}><span>NC</span><div><strong>{isBook?author:"Niraj Kumar Chaurasiya"}</strong><small>Draft preview · {isBook?[status,detail("startedAt")&&`Started ${detail("startedAt")}`,detail("completedAt")&&`Completed ${detail("completedAt")}`].filter(Boolean).join(" · "):`${readingTime} · ${category}`}</small></div></div>
        {isBook&&<>
          {cover&&<figure className={styles.previewCover}>{/* eslint-disable-next-line @next/next/no-img-element */}<img src={cover} alt={`Cover of ${p.title}`} referrerPolicy="no-referrer"/></figure>}
          {bookQuestion&&<blockquote><small>Central question</small>{bookQuestion}</blockquote>}
          {whyEntered&&<section><h2>Entering the conversation</h2><p>{whyEntered}</p></section>}
          {currentReflection&&<blockquote><small>Current reflection</small>{currentReflection}</blockquote>}
        </>}
        <WritingBlocksView blocks={p.blocks}/>
        {isBook&&<>
          {openQuestions.length>0&&<section><h2>Questions still open</h2><ol>{openQuestions.map((q,i)=><li key={i}>{q}</li>)}</ol></section>}
          {reflections.length>0&&<section><h2>Reflection log</h2>{reflections.map((r,i)=><section key={String(r.id??i)}><small>{String(r.date??"")}</small><h3>{String(r.title??"")}</h3><p>{String(r.body??"")}</p></section>)}</section>}
          {threads.length>0&&<section><h2>Reading threads</h2><div className={styles.topicList}>{threads.map((t,i)=><span key={i}>{t}</span>)}</div></section>}
        </>}
        {p.tags.trim()&&<div className={styles.topicList}>{p.tags.split(",").map((tag,i)=>tag.trim()&&<span key={i}>{tag.trim()}</span>)}</div>}
        {!isBook&&(originalDate||originalUrl)&&<aside className={styles.original}><strong>Original publication</strong>{originalDate&&<span>Originally published {originalDate}.</span>}{originalUrl&&<a href={originalUrl} target="_blank" rel="noreferrer">Open original ↗</a>}</aside>}
        <small className={styles.previewNote}>Local preview of the current working text. Nothing has been published.</small>
      </article>}
      <details className={styles.settings}><summary>{isBook?"Book settings · URL, topics, metadata":"Article settings · URL, category, metadata, original publication"}</summary><div>{p.settings}</div></details>
    </section>
  );
}
