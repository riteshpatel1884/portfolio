import React, { useState } from "react";
import { NAME } from "./data";

export const go = (path) => { window.location.hash = path; };

export const Ext = ({ href, children, ...p }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" {...p}>{children}</a>
);

/* Shows /logo.png. If the file is missing, shows your initials instead of a broken image. */
export const Avatar = ({ size = 40 }) => {
  const [ok, setOk] = useState(true);
  const initials = NAME.split(" ").map((w) => w[0]).join("");
  return (
    <span className="av" style={{ "--s": size + "px" }}>
      {ok ? <img src="/logo.png" alt="" onError={() => setOk(false)} /> : <b style={{ fontSize: size * 0.36 }}>{initials}</b>}
    </span>
  );
};
