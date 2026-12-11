import React, { useState } from "react";
import * as I from "../icons";
import { NAME, X_PROFILE } from "../data";
import { Avatar, Ext } from "../shared";

/* A post from X. The counts are the real ones stored in data.js. */
export default function UpdateCard({ post, likes, toggleLike, share }) {
  const [imgOk, setImgOk] = useState(true);
  const s = post.stats || {};
  const url = post.link?.href || post.postUrl || X_PROFILE;
  const stats = [["replies", I.CommentIcon], ["reposts", I.RepostIcon], ["likes", I.HeartIcon], ["views", I.ChartIcon]].filter(([k]) => s[k]);
  return (
    <article className="card update">
      <header>
        <Avatar size={40} />
        <div><b>{NAME} <I.VerifiedBadge size={16} /></b><span className="muted">{post.date}{post.pinned ? ", pinned" : ""}</span></div>
        <Ext href={post.postUrl || X_PROFILE} className="round" aria-label="View on X"><I.XLogo size={15} /></Ext>
      </header>
      <p className="update-text">{post.text}</p>
      {post.image && imgOk && <img src={post.image} alt="" loading="lazy" onError={() => setImgOk(false)} />}
      {post.link && (
        <Ext href={post.link.href} className="linkbox">
          <span><b>{post.link.label}</b><small>{post.link.url}</small></span><I.ArrowUpRightIcon size={18} />
        </Ext>
      )}
      <footer>
        {stats.map(([k, Icon]) => <span key={k} title={k + " on X"}><Icon size={15} /> {s[k]}</span>)}
        <button className="round like" data-liked={!!likes[post.id]} aria-pressed={!!likes[post.id]} aria-label="Like" onClick={() => toggleLike(post.id)}><I.HeartIcon size={19} /></button>
        <button className="round" aria-label="Share" onClick={() => share(url)}><I.SendIcon size={18} /></button>
      </footer>
    </article>
  );
}
