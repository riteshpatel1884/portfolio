import React from "react";
import * as I from "../icons";
import { NAME, HANDLE, EMAIL, GITHUB, LINKEDIN, SITE, X_PROFILE, FOLLOWERS, projects, certifications } from "../data";
import { Avatar, Ext } from "../shared";

export default function IdentityCard({ share }) {
  return (
    <section className="card identity">
      <Ext href={SITE} className="cover" aria-label="Visit buncho.live">buncho<em>.live</em></Ext>
      <div className="identity-body">
        <Avatar size={104} />
        <span className="status">Open to AI engineering roles</span>
        <h1>{NAME} <I.VerifiedBadge size={20} /></h1>
        <p className="muted">@{HANDLE} · Ghaziabad, India</p>
        <p>AI engineer building retrieval systems and agents, and the evaluation that shows whether they hold up outside a demo.</p>
        <div className="numbers">
          <a href="#projects"><b>{projects.length}</b>Projects</a>
          <a href="#education"><b>{certifications.length}</b>Certificate</a>
          <Ext href={X_PROFILE}><b>{FOLLOWERS}</b>X followers</Ext>
        </div>
        <div className="buttons">
          <a className="btn btn-accent" href="#contact">Message</a>
          <button className="btn" onClick={() => share(window.location.origin)}>Share</button>
        </div>
        <div className="socials">
          <Ext href={GITHUB} className="round" aria-label="GitHub"><I.GithubIcon size={20} /></Ext>
          <Ext href={LINKEDIN} className="round" aria-label="LinkedIn"><I.LinkedinIcon size={20} /></Ext>
          <Ext href={X_PROFILE} className="round" aria-label="X"><I.XLogo size={17} /></Ext>
          <a href={"mailto:" + EMAIL} className="round" aria-label="Email"><I.MailIcon size={20} /></a>
        </div>
      </div>
    </section>
  );
}
