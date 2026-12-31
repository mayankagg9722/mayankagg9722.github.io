import React from 'react';
import { ArrowUpRight, CalendarDays, Mail } from 'lucide-react';
import { social } from '../config/seo.config';

export default function ContactPro() {
  return (
    <section id="contact" className="shell block-section split" aria-labelledby="contact-title">
      <div>
        <h2 id="contact-title">Get in touch</h2>
        <p>For engineering questions, speaking invitations or mentoring, here’s how to reach me.</p>
      </div>
      <div className="contact-actions">
        <a href={`mailto:${social.email}`} className="button primary"><Mail size={18} /> Email me</a>
        <a href={social.topmate} className="button"><CalendarDays size={18} /> Book a mentoring call <ArrowUpRight size={16} /></a>
      </div>
    </section>
  );
}
