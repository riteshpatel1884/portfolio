import React, { Component } from "react";
import { GitHubCalendar } from "react-github-calendar";
import UpdateCard from "../parts/UpdateCard";
import { HANDLE, GITHUB, feedPosts, projects, results } from "../data";
import { Ext, go } from "../shared";

class Guard extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? <Ext href={GITHUB} className="btn">See activity on GitHub</Ext> : this.props.children; }
}

export default function ProfilePage({ theme, ...actions }) {
  const posts = [...feedPosts].sort((a, b) => Number(!!b.pinned) - Number(!!a.pinned));
  return (
    <>
      <h2 className="title">Highlights</h2>
      <div className="highlights">
        {projects.map((p) => (
          <button key={p.title} className="card" onClick={() => go("projects/" + p.title)}>
            <span className="muted">{p.title}</span>
            <b>{results[p.title][0].t}</b>
            <span>{results[p.title][0].l}</span>
          </button>
        ))}
      </div>

      <h2 className="title">Updates</h2>
      {posts.map((p) => <UpdateCard key={p.id} post={p} {...actions} />)}

      <h2 className="title">GitHub activity</h2>
      <div className="card activity">
        <Guard>
          <GitHubCalendar username={HANDLE} colorScheme={theme} blockSize={11} blockMargin={3} fontSize={12}
            theme={{ light: ["#e5ece9", "#a7e9cd", "#4fd6a0", "#0eb17a", "#076b4b"], dark: ["#14261f", "#053629", "#076b4b", "#0eb17a", "#00ffa2"] }} />
        </Guard>
      </div>
    </>
  );
}
