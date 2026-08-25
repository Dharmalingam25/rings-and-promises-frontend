import { useEffect, useState } from "react";
import { useFormik } from "formik";
import { FiMapPin, FiMail, FiPhone } from "react-icons/fi";
import "./Contact.css";

const initialValues = {
  fullName: "",
  email: "",
  phone: "",
  eventType: "",
  eventDate: "",
  guestCount: "",
  venuePreference: "",
  budgetRange: "",
  services: [],
  vision: "",
};
const services = [
  "Full Planning",
  "Day-of Coordination",
  "Decor & Styling",
  "Catering",
  "Photography",
  "Other",
];

function formatPhoneInput(rawValue) {
  // Strip everything except digits
  let digits = rawValue.replace(/\D/g, "");

  // Remove a leading "91" if the user typed it as part of the number
  if (digits.startsWith("91")) {
    digits = digits.slice(2);
  }

  // Limit to 10 digits total
  digits = digits.slice(0, 10);

  let formatted = "+91";
  if (digits.length > 0) {
    formatted += " " + digits.slice(0, 5);
  }
  if (digits.length > 5) {
    formatted += " " + digits.slice(5, 10);
  }

  return formatted;
}

function validate(values) {
  const errors = {};
  if (!values.fullName.trim()) errors.fullName = "Please enter your full name.";
  if (!values.email) errors.email = "Please enter your email address.";
  else if (!/^\S+@\S+\.\S+$/.test(values.email))
    errors.email = "Please enter a valid email address.";
  if (!values.phone.trim()) errors.phone = "Please enter your phone number.";
  else if (!/^\+91 \d{5} \d{5}$/.test(values.phone.trim()))
  errors.phone = "Format must be +91 XXXXX XXXXX (10 digits).";
  if (!values.eventType) errors.eventType = "Please select an event type.";
  return errors;
}

export default function Contact() {
  const [status, setStatus] = useState("idle");
  useEffect(() => {
    if (status !== "success") return undefined;
    const timeoutId = window.setTimeout(() => setStatus("idle"), 10_000);
    return () => window.clearTimeout(timeoutId);
  }, [status]);

  const formik = useFormik({
    initialValues,
    validate,
    onSubmit: async (values, { resetForm, setSubmitting }) => {
      setStatus("idle");
      try {
        const response = await fetch("http://localhost:8080/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
        });
        if (!response.ok) throw new Error("Submission failed");
        resetForm();
        setStatus("success");
      } catch {
        setStatus("error");
      } finally {
        setSubmitting(false);
      }
    },
  });
  const fieldError = (field) => formik.touched[field] && formik.errors[field];

  return (
    <section className="contact-page">
      <div className="contact-inner">
        <div className="contact-info">
          <h1 className="contact-heading">Let's plan something beautiful.</h1>
          <p className="contact-subtext">
            Tell us a little about your event and we'll get back to you within
            24 hours with next steps.
          </p>
          <InfoCard
            Icon={FiMapPin}
            title="Visit Us"
            text="Ambattur, Chennai, Tamil Nadu, India"
          />
          <InfoCard
            Icon={FiMail}
            title="Email Us"
            text="hello@ringsandpromises.com"
          />
          <InfoCard Icon={FiPhone} title="Call Us" text="+91 98765 43210" />
        </div>
        <form
          className="contact-form"
          onSubmit={formik.handleSubmit}
          noValidate
        >
          <div className="form-row">
            <Field
              label="Full Name"
              name="fullName"
              placeholder="Your name"
              formik={formik}
              error={fieldError("fullName")}
            />
            <Field
              label="Email Address"
              name="email"
              type="email"
              placeholder="you@example.com"
              formik={formik}
              error={fieldError("email")}
            />
          </div>
          <div className="form-row">
           <Field
              label="Phone Number"
              name="phone"
              type="tel"
              placeholder="+91 00000 00000"
              formik={formik}
              error={fieldError("phone")}
              onChangeOverride={(e) => {
                const formatted = formatPhoneInput(e.target.value);
                formik.setFieldValue("phone", formatted);
              }}
            />
            <SelectField
              label="Event Type"
              name="eventType"
              formik={formik}
              error={fieldError("eventType")}
              options={[
                "Wedding",
                "Engagement",
                "Reception",
                "Anniversary",
                "Birthday",
                "Corporate",
                "Other",
              ]}
            />
          </div>
          <div className="form-row">
            <Field
              label="Preferred Event Date"
              name="eventDate"
              type="date"
              formik={formik}
            />
            <SelectField
              label="Estimated Guest Count"
              name="guestCount"
              placeholder="Select range"
              formik={formik}
              options={["Under 50", "50–100", "100–200", "200–500", "500+"]}
            />
          </div>
          <div className="form-row">
            <SelectField
              label="Venue Preference"
              name="venuePreference"
              formik={formik}
              options={["Indoor", "Outdoor", "Destination", "Not decided yet"]}
            />
            <SelectField
              label="Budget Range"
              name="budgetRange"
              placeholder="Select range"
              formik={formik}
              options={["Under ₹2L", "₹2L – ₹5L", "₹5L – ₹10L", "₹10L+"]}
            />
          </div>
          <div className="form-field">
            <label>Services Needed</label>
            <div className="checkbox-grid">
              {services.map((service) => (
                <label key={service} className="checkbox-pill">
                  <input
                    type="checkbox"
                    name="services"
                    value={service}
                    checked={formik.values.services.includes(service)}
                    onChange={formik.handleChange}
                  />
                  {service}
                </label>
              ))}
            </div>
          </div>
          <div className="form-field">
            <label htmlFor="vision">Your Vision (optional)</label>
            <textarea
              id="vision"
              name="vision"
              value={formik.values.vision}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Tell us anything else about your dream day..."
              rows={4}
            />
          </div>
          <button
            type="submit"
            className="submit-btn"
            disabled={formik.isSubmitting}
          >
            {formik.isSubmitting ? "Sending..." : "Submit Inquiry"}
          </button>
          {status === "success" && (
            <p className="form-status success" role="status">
              Thank you! We've received your inquiry and will be in touch soon.
            </p>
          )}
          {status === "error" && (
            <p className="form-status error" role="alert">
              Something went wrong. Please try again in a moment.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

function InfoCard({ Icon, title, text }) {
  return (
    <div className="info-card">
      <Icon className="info-icon" />
      <div>
        <h4>{title}</h4>
        <p>{text}</p>
      </div>
    </div>
  );
}
function Field({ label, name, type = "text", placeholder, formik, error, onChangeOverride }) {
  return (
    <div className="form-field">
      <label htmlFor={name}>{label}</label>
      <input
        id={name}
        type={type}
        name={name}
        value={formik.values[name]}
        onChange={onChangeOverride || formik.handleChange}
        onBlur={formik.handleBlur}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
      />
      {error && (
        <p id={`${name}-error`} className="field-error">
          {error}
        </p>
      )}
    </div>
  );
}
function SelectField({
  label,
  name,
  options,
  formik,
  error,
  placeholder = "Select one",
}) {
  return (
    <div className="form-field">
      <label htmlFor={name}>{label}</label>
      <select
        id={name}
        name={name}
        value={formik.values[name]}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
      {error && (
        <p id={`${name}-error`} className="field-error">
          {error}
        </p>
      )}
    </div>
  );
}
