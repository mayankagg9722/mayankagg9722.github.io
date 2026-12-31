import React from 'react';
import { ArrowUpRight, CalendarDays, ChevronDown, GitPullRequest, Mic, Podcast } from 'lucide-react';
import { social } from '../config/seo.config';

const contributions = [
  ['Azure File CSI Driver', 'Custom metadata for file share snapshots', 'kubernetes-sigs/azurefile-csi-driver', 3337],
  ['Azure REST API Specs', 'Stable Azure Data Protection API specifications', 'Azure/azure-rest-api-specs', 31689],
  ['Velero', 'Filter persistent volumes by their attributes in backup policies', 'velero-io/velero', 8383],
  ['Azure Service Operator', 'Create backup instances from Kubernetes', 'Azure/azure-service-operator', 3736],
  ['Azure SDK for .NET', 'Client support for Azure Data Protection', 'Azure/azure-sdk-for-net', 20683],
];

export default function AboutPro() {
  return (
    <section className="shell block-section split" id="about" aria-labelledby="about-title">
      <div>
        <h2 id="about-title">Beyond the code</h2>
        <p>I like making technical work easier to understand, whether I’m explaining a design to another engineer or asking someone how they found their career.</p>
      </div>
      <div className="community">
        <article>
          <Mic />
          <div>
            <h3>Speaking · KubeCon Europe</h3>
            <p>In Paris in 2024, I presented our work on protecting Kubernetes applications with Azure Kubernetes Service Backup.</p>
          </div>
        </article>
        <article>
          <Podcast />
          <div>
            <h3>Podcast · The Openers</h3>
            <p>I co-host The Openers to help students and professionals make informed choices about education and careers. We ask guests what a typical day looks like, how they got there and what they wish they’d known before starting.</p>
            <a className="text-link" href={social.youtube}>Watch on YouTube <ArrowUpRight size={16} /></a>
          </div>
        </article>
        <article id="mentoring">
          <CalendarDays />
          <div>
            <h3>Mentoring · Topmate</h3>
            <p>I work one-on-one with software engineers to review résumés, practice interviews and plan their next career move.</p>
            <a className="text-link" href={social.topmate}>Book a session on Topmate <ArrowUpRight size={16} /></a>
          </div>
        </article>
        <article id="open-source">
          <GitPullRequest />
          <div>
            <h3>Open source · Azure &amp; Kubernetes</h3>
            <p>From 2021 to 2026, I contributed 16 merged pull requests across five projects, from Azure’s data protection APIs to the Kubernetes tools that manage backups and snapshots.</p>
            <details className="more contributions">
              <summary>Selected merged pull requests <ChevronDown size={16} /></summary>
              <ul>
                {contributions.map(([project, change, repo, number]) => (
                  <li key={repo}>
                    <a href={`https://github.com/${repo}/pull/${number}`}>
                      <strong>{project} <span>#{number} <ArrowUpRight size={15} /></span></strong>
                      {change}
                    </a>
                  </li>
                ))}
              </ul>
            </details>
          </div>
        </article>
      </div>
    </section>
  );
}
