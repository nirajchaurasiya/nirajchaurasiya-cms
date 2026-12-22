"use client";

import { useState, type ReactNode } from "react";
import styles from "./WritingComposer.module.css";

type Section = { id: string; heading: string; body: string; points: string };
type Props = {
  title: string; summary: string; eyebrow: string; description: string; tags: string;
  details: Record<string, unknown>; sections: Section[]; settings: ReactNode;
  onTitleChange: (value: string) => void;
  onSummaryChange: (value: string) => void;
  onDescriptionChange: (value: string) => void;
  onCentralQuestionChange: (value: string) => void;
  onSectionChange: (id: string, field: "heading" | "body" | "points", value: string) => void;
  onAddSection: () => void;
  onRemoveSection: (id: string) => void;
  onMoveSection: (id: string, direction: -1 | 1) => void;
};

export default function WritingComposer(p: Props) {
  const [preview, setPreview] = useState(false);
  const [focus, setFocus] = useState(false);
  const wordCount = [p.description, ...p.sections.flatMap(s => [s.heading, s.body, s.points])].join(" ").trim().split(/\s+/).filter(Boolean).length;
  const readingTime = typeof p.details.readingTime === "string" && p.details.readingTime || (wordCount ? `${Math.max(1, Math.ceil(wordCount / 220))} min read` : "0 min read");
  const question = typeof p.details.centralQuestion === "string" ? p.details.centralQuestion : "";
  const originalDate = typeof p.details.originalPublishedAt === "string" ? p.details.originalPublishedAt : "";
  const originalUrl = typeof p.details.externalUrl === "string" && /^https?:\/\//i.test(p.details.externalUrl) ? p.details.externalUrl : "";
  const category = typeof p.details.category === "string" && p.details.category || "Writing";
  return (
    <section className={styles.composer} data-writing-focus={focus ? "true" : undefined}>
      <header className={styles.toolbar}>
        <div className={styles.tabs} aria-label="Editor mode">
          <button type="button" aria-pressed={!preview} onClick={() => setPreview(false)}>Write</button>
          <button type="button" aria-pressed={preview} onClick={() => setPreview(true)}>Preview</button>
        </div>
        <span className={styles.count}>{wordCount} words · {readingTime}</span>
        <button type="button" className={styles.focus} aria-pressed={focus} onClick={() => setFocus(!focus)}>{focus ? "Show menu" : "Hide menu"}</button>
      </header>
      <div className={styles.paper} hidden={preview}>
        <textarea className={styles.title} name="title" rows={1} value={p.title} required maxLength={240} aria-label="Essay title" placeholder="Title" onChange={e => p.onTitleChange(e.target.value.replace(/\r?\n/g, " "))} />
        <textarea className={styles.subtitle} name="summary" value={p.summary} maxLength={1200} rows={2} aria-label="Essay summary" placeholder="Subtitle or short summary…" onChange={e => p.onSummaryChange(e.target.value)} />
        <div className={styles.byline}><span>NC</span><div><strong>Niraj Kumar Chaurasiya</strong><small>Working draft · {readingTime}</small></div></div>
        <textarea className={styles.proseInput} rows={3} aria-label="Opening description" placeholder="Begin your story…" value={p.description} onChange={e => p.onDescriptionChange(e.target.value)} />
        <label className={styles.questionEditor}>
          <span>Central question (optional)</span>
          <textarea rows={3} value={question} aria-label="Central question" placeholder="Write the central question or pull quote…" onChange={e => p.onCentralQuestionChange(e.target.value)} />
          <small>Appears as an italic quotation under the opening paragraph.</small>
        </label>
        {p.sections.map((s, index) => (
          <section className={styles.section} key={s.id}>
            <div className={styles.sectionTools}>
              <span>Section {index + 1}</span>
              <button type="button" onClick={() => p.onMoveSection(s.id, -1)} disabled={index === 0} aria-label={`Move section ${index + 1} up`}>↑</button>
              <button type="button" onClick={() => p.onMoveSection(s.id, 1)} disabled={index === p.sections.length - 1} aria-label={`Move section ${index + 1} down`}>↓</button>
              <button type="button" disabled={p.sections.length === 1} aria-label={`Remove section ${index + 1}`} onClick={() => { if ((!s.heading && !s.body && !s.points) || window.confirm("Remove this section from the working draft?")) p.onRemoveSection(s.id); }}>Remove</button>
            </div>
            <input className={styles.heading} value={s.heading} aria-label={`Section ${index + 1} heading`} placeholder="Section heading (optional)" onChange={e => p.onSectionChange(s.id, "heading", e.target.value)} />
            <textarea className={styles.proseInput} rows={5} value={s.body} aria-label={`Section ${index + 1} body`} placeholder="Write your thoughts…" onChange={e => p.onSectionChange(s.id, "body", e.target.value)} />
            <details className={styles.points} open={s.points ? true : undefined}>
              <summary>Bullet points</summary>
              <textarea value={s.points} rows={3} aria-label={`Section ${index + 1} bullet points`} placeholder="One point per line" onChange={e => p.onSectionChange(s.id, "points", e.target.value)} />
            </details>
          </section>
        ))}
        <button type="button" className={styles.add} onClick={p.onAddSection}>＋ Add section</button>
      </div>
      {preview && (
        <article className={`${styles.paper} ${styles.preview}`} aria-label="Unsaved essay preview">
          <div className={styles.kicker}>{p.eyebrow || category}</div>
          <h1>{p.title || "Untitled essay"}</h1>
          {p.summary && <p className={styles.previewSummary}>{p.summary}</p>}
          <div className={styles.byline}><span>NC</span><div><strong>Niraj Kumar Chaurasiya</strong><small>Draft preview · {readingTime} · {category}</small></div></div>
          {p.description && <p>{p.description}</p>}
          {question && <blockquote><small>Central question</small>{question}</blockquote>}
          {p.sections.map(s => <section key={s.id}>{s.heading && <h2>{s.heading}</h2>}{s.body && <p>{s.body}</p>}{s.points.trim() && <ul>{s.points.split("\n").filter(point => point.trim()).map((point, i) => <li key={i}>{point.trim()}</li>)}</ul>}</section>)}
          {p.tags.trim() && <div className={styles.topicList}>{p.tags.split(",").map((tag, i) => tag.trim() && <span key={i}>{tag.trim()}</span>)}</div>}
          {(originalDate || originalUrl) && <aside className={styles.original}>
            <strong>Original publication</strong>
            {originalDate && <span>Originally published {originalDate}.</span>}
            {originalUrl && <a href={originalUrl} target="_blank" rel="noreferrer">Open original ↗</a>}
          </aside>}
          <small className={styles.previewNote}>Local preview of the current working text. Nothing has been published.</small>
        </article>
      )}
      <details className={styles.settings}>
        <summary>Article settings · URL, category, metadata, original publication</summary>
        <div>{p.settings}</div>
      </details>
    </section>
  );
}

