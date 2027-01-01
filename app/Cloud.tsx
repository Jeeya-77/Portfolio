"use client";
import { useState } from "react";

const cloudPath = "M20 48a14 14 0 0 1 2-28 20 20 0 0 1 38-4 16 16 0 1 1 4 32Z";

export function Launch() {
  return (
    <div className="launch" aria-hidden="true">
      <svg viewBox="0 0 84 56"><path d={cloudPath} pathLength={1} /></svg>
      <ol><li>Starting instance</li><li>Running health checks</li><li>Jeeya’s portfolio is live</li></ol>
      <i />
    </div>
  );
}

const nodes = {
  app: ["Web and Android apps", "React and React Native screens for patients, doctors and admins."],
  ec2: ["Amazon EC2", "Hosts the application: Nginx in front of a Node.js and Express API."],
  rds: ["Amazon RDS", "The PostgreSQL database for health records."],
  s3: ["Amazon S3", "Stores uploaded medical files."],
  sns: ["Amazon SNS", "Sends email verification and notifications."],
};
type Key = keyof typeof nodes;

export function Architecture() {
  const [on, setOn] = useState<Key>("ec2");
  const node = (k: Key) => <button type="button" className={`node ${k}`} aria-pressed={on === k} onClick={() => setOn(k)}>{nodes[k][0]}</button>;
  return (
    <section className="arch wrap" id="cloud">
      <div className="arch-head"><h2>How Mero Swasthya<br /><span>runs in the cloud.</span></h2><p>Select a service to see the job it does.</p></div>
      <div className="arch-map">
        {node("app")}<i className="pipe" />{node("ec2")}<i className="pipe" />
        <div className="arch-stack">{node("rds")}{node("s3")}{node("sns")}</div>
      </div>
      <p className="arch-info" aria-live="polite"><b>{nodes[on][0]}</b> {nodes[on][1]}</p>
    </section>
  );
}
