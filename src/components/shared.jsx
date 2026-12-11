import React from "react";

export const go = (path) => { window.location.hash = path; };

export const Ext = ({ href, children, ...p }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" {...p}>{children}</a>
);

export const Avatar = ({ size = 40 }) => (
  <span className="av" style={{ "--s": size + "px" }}><img src="/logo.png" alt="" /></span>
);
