import React from "react";
import * as I from "../icons";
import { EMAIL, PHONE, LINKEDIN } from "../data";
import { Ext } from "../shared";
import ChatPanel from "../chat/ChatPanel";

export default function ContactPage({ chat }) {
  return (
    <>
      <div className="reach">
        <a className="card" href={"mailto:" + EMAIL}><I.MailIcon size={22} /><b>Email</b><span>{EMAIL}</span></a>
        <a className="card" href={"tel:" + PHONE.replace(/\s/g, "")}><I.PhoneIcon size={22} /><b>Call</b><span>{PHONE}</span></a>
        <Ext className="card" href={LINKEDIN}><I.LinkedinIcon size={22} /><b>LinkedIn</b><span>Connect with me</span></Ext>
      </div>
      <ChatPanel chat={chat} />
    </>
  );
}
