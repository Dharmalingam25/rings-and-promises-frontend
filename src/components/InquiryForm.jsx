import './InquiryForm.css';

const eventTypes = [
  'Wedding Planning & Management',
  'Reception Events',
  'Engagement Ceremony',
  'Birthday Parties (Kids & Adults)',
  'Baby Shower',
  'Naming Ceremony',
  'Puberty Function',
  'Housewarming / Griha Pravesh',
  'Anniversary Celebrations',
  'Get-togethers & Reunions',
  'Pongal Event Management',
  'Christmas Event Management',
  'New Year Event Management',
  'Cultural Programs & Traditional Events (Dance, Music, Chenda Melam, Folk Arts)',
  'School & College Events (Annual Day, Farewell, Cultural Fests)',
  'Community / Public Events (Fairs, Exhibitions, Local Gatherings)'
];

export default function InquiryForm() {
  function handleSubmit(event) {
    event.preventDefault();
  }

  return (
    <section className="inquiry-section" id="contact">
      <div className="inquiry-inner">
        <div className="inquiry-intro">
          <p className="inquiry-kicker">Let&apos;s plan something beautiful</p>
          <h2 className="inquiry-title">Tell us about your celebration.</h2>
          <p className="inquiry-subtext">
            Share a few details and our team will get back to you to begin shaping your event.
          </p>
        </div>

        <form className="inquiry-form" onSubmit={handleSubmit}>
          <div className="form-field">
            <label htmlFor="first-name">First name</label>
            <input id="first-name" name="firstName" type="text" autoComplete="given-name" required />
          </div>

          <div className="form-field">
            <label htmlFor="last-name">Last name</label>
            <input id="last-name" name="lastName" type="text" autoComplete="family-name" required />
          </div>

          <div className="form-field">
            <label htmlFor="phone-number">Phone number</label>
            <input id="phone-number" name="phoneNumber" type="tel" autoComplete="tel" required />
          </div>

          <div className="form-field">
            <label htmlFor="email">Email address</label>
            <input id="email" name="email" type="email" autoComplete="email" required />
          </div>

          <div className="form-field">
            <label htmlFor="city">City</label>
            <input id="city" name="city" type="text" autoComplete="address-level2" required />
          </div>

          <div className="form-field">
            <label htmlFor="event-date">Date of event</label>
            <input id="event-date" name="eventDate" type="date" required />
          </div>

          <div className="form-field form-field-wide">
            <label htmlFor="event-type">Event type</label>
            <select id="event-type" name="eventType" defaultValue="" required>
              <option value="" disabled>Select an event type</option>
              {eventTypes.map((eventType) => (
                <option key={eventType} value={eventType}>{eventType}</option>
              ))}
            </select>
          </div>

          <div className="form-field form-field-wide">
            <label htmlFor="message">Tell us more</label>
            <textarea
              id="message"
              name="message"
              rows="5"
              placeholder="Tell us about your plans, guest count, venue, or anything else we should know."
            />
          </div>

          <button className="inquiry-submit" type="submit">Send enquiry <span aria-hidden="true">-&gt;</span></button>
        </form>
      </div>
    </section>
  );
}