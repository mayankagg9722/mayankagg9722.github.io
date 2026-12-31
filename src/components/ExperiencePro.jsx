import React from 'react';
import { ArrowUpRight, Database, HardDrive, Workflow, Boxes, ChevronDown } from 'lucide-react';
import { articleUrl } from './ArticlesPro';

const work = [
  {
    title: 'Agentic engineering workflows',
    icon: Workflow,
    text: 'I helped lead our team’s shift from manual debugging to investigations that can start with an alert. We check the agent’s recommendations by replaying past incidents without revealing the outcome.',
    href: `${articleUrl}#evaluation`,
    link: 'How we evaluate agents',
  },
  {
    title: 'Azure Kubernetes Service Backup',
    icon: Boxes,
    text: 'I led the engineering team that brought AKS Backup to general availability. We worked on restoring both Kubernetes resources and the data behind stateful applications.',
    href: 'https://learn.microsoft.com/en-us/azure/backup/azure-kubernetes-service-backup-overview',
    link: 'AKS Backup overview',
  },
  {
    title: 'Azure Cosmos DB resilience',
    icon: Database,
    text: 'I work on backup and disaster recovery for cloud databases. The question that guides this work is whether a customer can recover the right data after a failure or an accidental change.',
    href: 'https://learn.microsoft.com/en-us/azure/cosmos-db/continuous-backup-restore-introduction',
    link: 'Point-in-time restore',
  },
  {
    title: 'Azure Disk Backup',
    icon: HardDrive,
    text: 'I built a service for managed disk backups and led work on a state machine that coordinates long-running backup and restore jobs across different workloads.',
    href: 'https://learn.microsoft.com/en-us/azure/backup/disk-backup-overview',
    link: 'Azure Disk Backup overview',
  },
];

const roles = [
  ['2025 – Present', 'Senior Software Engineer', 'Microsoft', <>
    <p>I helped lead the development of scalable AI workflows with <a href={articleUrl}>Azure SRE Agent</a> for incident investigation, customer support and automated triage for customer failures.</p>
    <p>I work on backup and recovery for Azure Cosmos DB and Azure Database for PostgreSQL Flexible Server.</p>
    <p><strong>Private previews I contributed to:</strong></p>
    <ul>
      <li>Azure Backup for PostgreSQL Flexible Server with long-term retention (LTR).</li>
      <li>Vault-tier backup for Azure Files (SMB) volumes in Azure Kubernetes Service (AKS).</li>
    </ul>
  </>],
  ['2021 – 2025', 'Software Engineer II', 'Microsoft', <p>I led the team that brought AKS Backup to general availability (GA) for persistent volumes backed by Azure Disks. I then led the effort to extend support to Azure Files. I also contributed to Velero and Azure Service Operator.</p>],
  ['2019 – 2021', 'Software Engineer', 'Microsoft', <p>I contributed to the general availability of the Azure Data Protection platform, built the managed disk backup service and developed accessible backup and restore interfaces in the Azure portal.</p>],
  ['2017 – 2018', 'Co-founder & Developer', 'Team Go', <p>An Android campus app that brought academic information together for students at VIT.</p>],
];

export default function ExperiencePro() {
  return (
    <>
      <section className="shell block-section" id="work" aria-labelledby="work-title">
        <h2 id="work-title">Selected engineering work</h2>
        <div className="work-grid">
          {work.map(({ title, icon: Icon, text, href, link }) => (
            <article className="work-item" key={title}>
              <Icon className="accent" size={28} strokeWidth={1.6} />
              <h3>{title}</h3>
              <p>{text}</p>
              <a className="text-link" href={href}>{link} <ArrowUpRight size={16} /></a>
            </article>
          ))}
        </div>
      </section>

      <section className="shell block-section split" id="experience" aria-labelledby="experience-title">
        <div>
          <h2 id="experience-title">Experience</h2>
          <p>Building Azure services since 2019.</p>
          <details className="more stack">
            <summary>Technology stack <ChevronDown size={16} /></summary>
            <p><strong>Services</strong> · Go, C#, Python, Node.js, REST and gRPC</p>
            <p><strong>Platform</strong> · Azure, Kubernetes, Docker, Terraform and GitOps</p>
            <p><strong>Data</strong> · Cosmos DB, PostgreSQL and Redis</p>
            <p><strong>Observability</strong> · Prometheus, Grafana and OpenTelemetry</p>
            <p><strong>Security &amp; compliance</strong> · Role-based access control (RBAC), Zero Trust, encryption, policy management, backup and disaster recovery</p>
            <p><strong>AI</strong> · GitHub Copilot SDK, MCP and Azure SRE Agent</p>
          </details>
        </div>
        <ol className="timeline">
          {roles.map(([period, title, company, description]) => (
            <li key={period}>
              <div className="kicker">{period}</div>
              <h3>{title} <span>· {company}</span></h3>
              {description}
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
