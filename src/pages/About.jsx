import { FiHeart, FiAward, FiSmile, FiTarget } from 'react-icons/fi';
import './About.css';

const values = [
  {
    icon: FiHeart,
    title: 'Care in Every Detail',
    description: 'From the first call to the final send-off, nothing is left to chance.'
  },
  {
    icon: FiAward,
    title: 'Trusted Partners',
    description: 'A curated network of vendors we\'ve worked with for years, not strangers.'
  },
  {
    icon: FiSmile,
    title: 'Stress-Free Planning',
    description: 'You focus on each other — we handle the logistics behind the scenes.'
  },
  {
    icon: FiTarget,
    title: 'Your Vision, Realized',
    description: 'We don\'t impose a template. Every event reflects the couple who dreamed it.'
  }
];

const milestones = [
  { year: '2015', text: 'Started with a single wedding, planned out of pure passion.' },
  { year: '2018', text: 'Grew into a full team, expanding into corporate and milestone events.' },
  { year: '2022', text: 'Crossed 200 celebrations planned across the country.' },
  { year: 'Today', text: 'Still doing what we love — one story at a time.' }
];

export default function About() {
  return (
    <section className="about-page relative overflow-hidden">
      <div className="about-hero relative z-10">
        <span className="eyebrow">Our Story</span>
        <h1>Celebrations, crafted with heart.</h1>
        <p>
          Rings &amp; Promises began with a simple belief: every celebration deserves to feel
          effortless for the people living it. What started as one wedding has grown into a
          team dedicated to turning your biggest moments into your most cherished memories.
        </p>
      </div>

      <div className="about-timeline relative z-10">
        {milestones.map((m, index) => (
          <div key={m.year} className="timeline-item">
            <div className="timeline-marker">
              <span className="timeline-dot" />
              {index < milestones.length - 1 && <span className="timeline-line" />}
            </div>
            <div className="timeline-content">
              <span className="timeline-year">{m.year}</span>
              <p>{m.text}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="about-values relative z-10">
        <div className="values-header">
          <span className="eyebrow">What We Stand For</span>
          <h2>Our Values</h2>
        </div>

        <div className="values-grid">
          {values.map(({ icon: Icon, title, description }) => (
            <div key={title} className="value-card group">
              <Icon className="value-icon" />
              <h4>{title}</h4>
              <p>{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
