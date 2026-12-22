/* eslint-disable @next/next/no-img-element */
import { type WritingBlock, writingBlockUrl } from "./writingBlocks";

export default function WritingBlocksView({blocks}:{blocks:WritingBlock[]}) {
  return <div className="writing-blocks-view">
    {blocks.map(block=>{
      if(block.kind==="heading") return block.text.trim() ? <h2 key={block.id} id={block.id}>{block.text}</h2>:null;
      if(block.kind==="paragraph") return block.text.trim() ? <p key={block.id} className={block.role==="opening"?"writing-block-opening":undefined}>{block.text}</p>:null;
      if(block.kind==="quote") return block.text.trim() ? <blockquote key={block.id} className="writing-block-quote">{block.role==="central-question" && <small>Central question</small>}{block.text}</blockquote>:null;
      if(block.kind==="list") { const items=block.text.split(/\r?\n/).filter(x=>x.trim()); return items.length ? <ul key={block.id}>{items.map((item,i)=><li key={i}>{item.trim()}</li>)}</ul>:null; }
      if(block.kind==="image") { const url=writingBlockUrl(block.url,true);return url?<figure key={block.id}><img src={url} alt={block.alt??""} loading="lazy" referrerPolicy="no-referrer"/>{block.text.trim()&&<figcaption>{block.text}</figcaption>}</figure>:block.text.trim()?<p key={block.id}>{block.text}</p>:null; }
      if(block.kind==="link") { const url=writingBlockUrl(block.url);return url?<p key={block.id} className="writing-block-link"><a href={url} target={url.startsWith("/")?undefined:"_blank"} rel="noreferrer">{block.text.trim()||url}</a></p>:block.text.trim()?<p key={block.id}>{block.text}</p>:null; }
      return null;
    })}
  </div>;
}
