import React from 'react';
import { ArrowRight, Clock3 } from 'lucide-react';

export const articleUrl = '/articles/azure-sre-agent.html';

export default function ArticlesPro() {
  return (
    <section id="articles" className="shell block-section" aria-labelledby="articles-title">
      <h2 id="articles-title">Featured writing</h2>
      <article>
        <a className="story" href={articleUrl}>
          <img src="/articles/azure-sre-agent-1x1.png" width="1200" height="1200" alt="" loading="lazy" />
          <div className="story-copy">
            <div className="kicker">Agentic AI <span> / </span> 2026 <span> / </span> <Clock3 size={14} /> 22 min read</div>
            <h3>From On-Demand Debugging to Agentic Operations with Azure SRE Agent</h3>
            <p>Three backups report the same timeout. Which one needs attention first? How we turned that judgment into a workflow other engineers can use.</p>
            <span className="text-link">Read the article <ArrowRight size={18} /></span>
          </div>
        </a>
      </article>
    </section>
  );
}
