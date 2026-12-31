import React from 'react';
import { ArrowUpRight, Plus } from 'lucide-react';

const projects = [
  {
    name: 'Gardianscale',
    summary: 'Faster CI builds with shared caching',
    challenge: 'A small code change could trigger a full build, including work that the previous build had already done.',
    approach: 'I built a CI/CD platform that provisions infrastructure and reuses cached dependencies across builds. A GitHub integration streams logs so developers can see where builds spend time.',
    outcome: 'Reusing cached work made some builds up to 50× faster.',
    tools: 'Go, Kubernetes, Docker',
  },
  {
    name: 'BandhanPoints',
    summary: 'Digital rewards for local businesses',
    challenge: 'Local businesses wanted to reward repeat customers without the cost of running a physical loyalty card program.',
    approach: 'I built a progressive web app where businesses could offer rewards and customers could earn and redeem points from their phones.',
    outcome: 'More than 50 businesses used the platform, with over 25,000 reward redemptions.',
    tools: 'React, Node.js, Firebase',
  },
  {
    name: 'VIT GO',
    summary: 'Campus information for 35,000+ students',
    challenge: 'Students needed a quick way to check their next class, assignment deadlines and exam schedules while moving around campus.',
    approach: 'At Team Go, we brought timetables, digital assignments, exam schedules and faculty messages together in one Android app.',
    outcome: 'VIT GO reached third place in the Productivity category on Google Play in India.',
    tools: 'Android, Firebase',
    url: 'https://github.com/mayankagg9722/VIT-Go',
  },
  {
    name: 'Edge.fit',
    summary: 'Real-time feedback for gym workouts',
    challenge: 'Logging a workout by hand interrupts the exercise and tells you little about your posture.',
    approach: 'Our hackathon team prototyped a virtual trainer that combined connected gym equipment with computer vision. We used video to recognize posture and integrated the demo with an Azure bot.',
    outcome: 'Edge.fit won first prize at the Microsoft Garage Hackathon in India.',
    tools: 'Azure, IoT, computer vision',
    url: 'https://github.com/mayankagg9722/MSFTGaradge-IOTEdge-SmartGym',
  },
];

export default function ProjectsPro() {
  return (
    <section className="shell block-section split" id="projects" aria-labelledby="projects-title">
      <div>
        <h2 id="projects-title">Independent projects</h2>
        <p>Expand a project to read the case study.</p>
      </div>
      <div className="project-list">
        {projects.map(({ name, summary, challenge, approach, outcome, tools, url }) => (
          <details key={name}>
            <summary><strong>{name}</strong> <span>{summary}</span> <Plus size={20} /></summary>
            <dl className="case-study">
              <dt>Challenge</dt><dd>{challenge}</dd>
              <dt>Approach</dt><dd>{approach}</dd>
              <dt>Outcome</dt><dd>{outcome}</dd>
            </dl>
            <div className="project-meta">
              <span>{tools}</span>
              {url && <a className="text-link" href={url}>View {name} on GitHub <ArrowUpRight size={16} /></a>}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
