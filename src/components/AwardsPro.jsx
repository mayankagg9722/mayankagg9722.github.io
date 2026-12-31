import React from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';

const awards = [
  ['2019', 'Microsoft Garage Hackathon, India', 'First prize · Edge.fit'],
  ['2018', 'CanSat Competition', 'First in Asia-Pacific · 18th worldwide', {
    text: 'I led software development for Team Sammard and designed the ground station interface for our flight in Texas. It displayed readings from Arduino-connected sensors so we could follow the CanSat’s descent.',
    href: 'https://github.com/llDev-Rootll/CanSat_2018_FSW',
    link: 'Team Sammard’s flight software and results',
  }],
  ['2017', 'NASA Space Apps Challenge', 'Global nominee · GoWater', {
    text: 'For the “Where’s the Water?” challenge, I built the Android app for Team Go. We combined satellite and rainfall data to help farmers explore how groundwater levels were changing.',
    href: 'https://2017.spaceappschallenge.org/challenges/planetary-blues/wheres-water/teams/team-go',
    link: 'View GoWater on NASA Space Apps',
  }],
  ['2017', 'Apple Developer Group App-A-Thon', 'Second prize'],
  ['2017', 'IEEE-PELS Electric Make-A-Thon', 'Second prize · SmartKitchen'],
  ['2017', 'Indian Space Conclave', 'Consolation prize · Mars rover prototype'],
  ['2016', 'Google DevFest', 'Platinum award · miBeatChat'],
];

function AwardRows({ items }) {
  return (
    <ul className="awards">
      {items.map(([year, title, prize, story]) => (
        <li key={title}>
          <time>{year}</time>
          <div>
            <strong>{title}</strong>
            <p>{prize}</p>
            {story && (
              <details className="more">
                <summary>What I built <ChevronDown size={16} /></summary>
                <p>{story.text}</p>
                <a className="text-link" href={story.href}>{story.link} <ArrowUpRight size={16} /></a>
              </details>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function AwardsPro() {
  return (
    <section id="awards" className="shell block-section split" aria-labelledby="awards-title">
      <h2 id="awards-title">Recognition</h2>
      <div>
        <AwardRows items={awards.slice(0, 3)} />
        <details className="more">
          <summary>Earlier awards <ChevronDown size={16} /></summary>
          <AwardRows items={awards.slice(3)} />
        </details>
      </div>
    </section>
  );
}
