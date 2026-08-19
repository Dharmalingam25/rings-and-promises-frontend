import { useState } from 'react';
import { FiMapPin, FiMail, FiPhone } from 'react-icons/fi';
import './Contact.css';

const initialForm = {
  fullName: '',
  email: '',
  phone: '',
  eventType: '',
  eventDate: '',
  guestCount: '',
  venuePreference: '',
  budgetRange: '',
  services: [],
  vision: ''
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleServiceToggle = (service) => {
    setForm((prev) => {
      const alreadySelected = prev.services.includes(service);
      return {
        ...prev,
        services: alreadySelected
          ? prev.services.filter((s) => s !== service)
          : [...prev.services, service]
      };
    });
  };

const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');

    try {
      const response = await fetch('http://localhost:8080/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });

      if (!response.ok) {
        throw new Error('Submission failed');
      }

      setStatus('success');
      setForm(initialForm);
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <section className="contact-page">
      <div className="contact-inner">
        <div className="contact-info">
          <h1 className="contact-heading">Let's plan something beautiful.</h1>
          <p className="contact-subtext">
            Tell us a little about your event and we'll get back to you within 24 hours with
            next steps.
          </p>

          <div className="info-card">
            <FiMapPin className="info-icon" />
            <div>
              <h4>Visit Us</h4>
              <p>Ambattur, Chennai, Tamil Nadu, India</p>
            </div>
          </div>

          <div className="info-card">
            <FiMail className="info-icon" />
            <div>
              <h4>Email Us</h4>
              <p>hello@ringsandpromises.com</p>
            </div>
          </div>

          <div className="info-card">
            <FiPhone className="info-icon" />
            <div>
              <h4>Call Us</h4>
              <p>+91 98765 43210</p>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-field">
              <label>Full Name</label>
              <input
                type="text"
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                placeholder="Your name"
                required
              />
            </div>
            <div className="form-field">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-field">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="+91 00000 00000"
                required
              />
            </div>
            <div className="form-field">
              <label>Event Type</label>
              <select name="eventType" value={form.eventType} onChange={handleChange} required>
                <option value="">Select one</option>
                <option>Wedding</option>
                <option>Engagement</option>
                <option>Reception</option>
                <option>Anniversary</option>
                <option>Birthday</option>
                <option>Corporate</option>
                <option>Other</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-field">
              <label>Preferred Event Date</label>
              <input
                type="date"
                name="eventDate"
                value={form.eventDate}
                onChange={handleChange}
              />
            </div>
            <div className="form-field">
              <label>Estimated Guest Count</label>
              <select name="guestCount" value={form.guestCount} onChange={handleChange}>
                <option value="">Select range</option>
                <option>Under 50</option>
                <option>50–100</option>
                <option>100–200</option>
                <option>200–500</option>
                <option>500+</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-field">
              <label>Venue Preference</label>
              <select
                name="venuePreference"
                value={form.venuePreference}
                onChange={handleChange}
              >
                <option value="">Select one</option>
                <option>Indoor</option>
                <option>Outdoor</option>
                <option>Destination</option>
                <option>Not decided yet</option>
              </select>
            </div>
            <div className="form-field">
              <label>Budget Range</label>
              <select name="budgetRange" value={form.budgetRange} onChange={handleChange}>
                <option value="">Select range</option>
                <option>Under ₹2L</option>
                <option>₹2L – ₹5L</option>
                <option>₹5L – ₹10L</option>
                <option>₹10L+</option>
              </select>
            </div>
          </div>

          <div className="form-field">
            <label>Services Needed</label>
            <div className="checkbox-grid">
              {['Full Planning', 'Day-of Coordination', 'Décor & Styling', 'Catering', 'Photography', 'Other'].map(
                (service) => (
                  <label key={service} className="checkbox-pill">
                    <input
                      type="checkbox"
                      checked={form.services.includes(service)}
                      onChange={() => handleServiceToggle(service)}
                    />
                    {service}
                  </label>
                )
              )}
            </div>
          </div>

          <div className="form-field">
            <label>Your Vision (optional)</label>
            <textarea
              name="vision"
              value={form.vision}
              onChange={handleChange}
              placeholder="Tell us anything else about your dream day..."
              rows={4}
            />
          </div>

          <button type="submit" className="submit-btn" disabled={status === 'submitting'}>
            {status === 'submitting' ? 'Sending...' : 'Submit Inquiry'}
          </button>

          {status === 'success' && (
            <p className="form-status success">
              Thank you! We've received your inquiry and will be in touch soon.
            </p>
          )}
          {status === 'error' && (
            <p className="form-status error">
              Something went wrong. Please try again in a moment.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}