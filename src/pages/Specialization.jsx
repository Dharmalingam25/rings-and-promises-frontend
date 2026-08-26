import { Link } from 'react-router-dom';
import { FiHeart, FiCamera, FiMusic, FiMapPin, FiGift, FiUsers } from 'react-icons/fi';
import {
  WeddingRingsArt,
  VenueArt,
  CameraArt,
  DecorArt,
  MusicArt,
  GuestsArt
} from '../components/SpecIllustrations';
import './Specialization.css';

const specializations = [
  {
    icon: FiHeart,
    title: 'Wedding Planning',
    description: 'Full-service planning from engagement to "I do" — every detail, timeline, and vendor handled with care.',
    size: 'large',
    Art: WeddingRingsArt
  },
  {
    icon: FiMapPin,
    title: 'Venue Selection',
    description: 'Access to hand-picked venues across every style and budget.',
    size: 'small',
    Art: VenueArt
  },
  {
    icon: FiCamera,
    title: 'Photography & Film',
    description: 'Partnered photographers and videographers who capture the moments you\'ll want forever.',
    size: 'small',
    Art: CameraArt
  },
  {
    icon: FiGift,
    title: 'Décor & Styling',
    description: 'From florals to lighting, we design spaces that feel unmistakably yours.',
    size: 'large',
    Art: DecorArt
  },
  {
    icon: FiMusic,
    title: 'Entertainment',
    description: 'Live bands, DJs, and performers to keep the night alive.',
    size: 'small',
    Art: MusicArt
  },
  {
    icon: FiUsers,
    title: 'Guest Experience',
    description: 'Seamless RSVPs, seating, and hospitality for every guest.',
    size: 'small',
    Art: GuestsArt
  }
];

const process = [
  {
    step: '01',
    title: 'Discovery Call',
    description: 'We learn about your vision, style, and priorities in a relaxed first conversation.'
  },
  {
    step: '02',
    title: 'Custom Proposal',
    description: 'A tailored plan and budget built around exactly what you want — no templates.'
  },
  {
    step: '03',
    title: 'Design & Booking',
    description: 'We lock in venues, vendors, and décor while you approve every detail.'
  },
  {
    step: '04',
    title: 'Event Day',
    description: 'We handle logistics on-site so you can be fully present in the moment.'
  }
];

const stats = [
  { number: '250+', label: 'Events Planned' },
  { number: '10+', label: 'Years of Experience' },
  { number: '98%', label: 'Happy Clients' },
  { number: '40+', label: 'Trusted Vendors' }
];

export default function Specialization() {
  return (
    <section className="specialization-page relative overflow-hidden">
      <div className="specialization-header">
        <span className="eyebrow">What We Do</span>
        <h1>Our Specializations</h1>
        <p>
          Every celebration is different. Here's how we bring yours to life, from the very
          first idea to the last dance.
        </p>
      </div>

      <div className="specialization-grid">
        {specializations.map(({ icon: Icon, title, description, size, Art }) => (
          <div key={title} className={`spec-card spec-${size} group`}>
            <div className="spec-image-wrap">
              <Art />
              <div className="spec-icon-wrap">
                <Icon className="spec-icon" />
              </div>
            </div>
            <div className="spec-text">
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="showcase">
        <div className="showcase-image">
          <WeddingRingsArt />
        </div>
        <div className="showcase-text">
          <span className="eyebrow">Signature Service</span>
          <h2>Weddings, planned end to end.</h2>
          <p>
            From your very first "yes" to the last dance of the night, our full-service wedding
            planning covers every detail — venue, décor, catering, photography, and the hundred
            small things that make a day unforgettable. You focus on each other; we handle the
            rest.
          </p>
          <Link to="/contact" className="showcase-btn">Start Planning Your Day</Link>
        </div>
      </div>

      <div className="process-section">
        <div className="values-header">
          <span className="eyebrow">Our Approach</span>
          <h2>How We Work</h2>
        </div>

        <div className="process-grid">
          {process.map(({ step, title, description }) => (
            <div key={step} className="process-card">
              <span className="process-step">{step}</span>
              <h4>{title}</h4>
              <p>{description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="stats-banner">
        <div className="stats-grid">
          {stats.map(({ number, label }) => (
            <div key={label} className="stat-item">
              <span className="stat-number">{number}</span>
              <span className="stat-label">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
