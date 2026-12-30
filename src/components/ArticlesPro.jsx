import React from 'react';
import { ArrowRight } from 'lucide-react';

const ArticlesPro = () => (
  <section id="articles" aria-labelledby="articles-title" className="scroll-mt-6 py-16 md:py-20 bg-dark-900">
    <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
      <h2 id="articles-title" className="text-center text-3xl md:text-4xl lg:text-5xl font-bold mb-10 md:mb-12">
        Articles
      </h2>
      <article className="max-w-5xl mx-auto">
        <a
          href="/articles/azure-sre-agent.html"
          className="group grid md:grid-cols-[34%_1fr] overflow-hidden rounded-3xl border border-dark-600 bg-dark-800 hover:border-teal-400/60 focus-visible:outline-teal-400 transition-colors"
        >
          <div className="relative overflow-hidden aspect-[2/1] md:aspect-auto">
            <img
              src="/articles/azure-sre-agent.png"
              alt=""
              loading="lazy"
              className="absolute right-0 h-full w-[250%] max-w-none object-cover object-right"
            />
          </div>
          <div className="p-6 sm:p-8 lg:p-10">
            <p className="text-sm font-medium text-teal-300">2026</p>
            <h3 className="mt-3 text-2xl lg:text-3xl font-bold tracking-tight">
              From On-Demand Debugging to Agentic Operations with Azure SRE Agent
            </h3>
            <p className="mt-4 text-gray-400 leading-relaxed">
              Three overnight backups report the same error. Which one needs attention first?
              How we turned dashboards and runbooks into workflows for support, on-call engineers
              and reliability reviews.
            </p>
            <span className="mt-6 inline-flex items-center gap-2 font-semibold text-teal-300">
              Read article
              <ArrowRight aria-hidden="true" className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </span>
          </div>
        </a>
      </article>
    </div>
  </section>
);

export default ArticlesPro;
