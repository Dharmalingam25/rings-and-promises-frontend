import { useEffect, useState } from "react";
import { useFormik } from "formik";
import Select from "react-select";
import { FiMapPin, FiMail, FiPhone } from "react-icons/fi";
import planningIllustration from "../../assets/contact-planning-illustration.png";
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
  services: "",
  otherEventType: "",
  otherService: "",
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
  if (!values.eventDate) {
    errors.eventDate = "Please select your event date.";
  } else {
    const selectedDate = new Date(`${values.eventDate}T00:00:00`);
    const tomorrow = new Date();
    tomorrow.setHours(0, 0, 0, 0);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const latestEventDate = new Date("2100-12-31T00:00:00");
    if (selectedDate < tomorrow)
      errors.eventDate = "Please select a future date.";
    else if (selectedDate > latestEventDate) {
      errors.eventDate = "Please select a date no later than 31 December 2100.";
    }
  }
  if (!values.guestCount)
    errors.guestCount = "Please select an estimated guest count.";
  if (!values.venuePreference)
    errors.venuePreference = "Please select a venue preference.";
  if (!values.budgetRange) errors.budgetRange = "Please select a budget range.";
  if (values.eventType === "Other" && !values.otherEventType.trim()) {
    errors.otherEventType = "Please specify the event type.";
  }
  if (!values.services) errors.services = "Please select a service.";
  if (values.services === "Other" && !values.otherService.trim()) {
    errors.otherService = "Please specify the service.";
  }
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
      const { otherEventType, otherService, ...formValues } = values;
      const payload = {
        ...formValues,
        eventType:
          values.eventType === "Other"
            ? otherEventType.trim()
            : values.eventType,
        // The API previously received services as an array; retain that contract
        // while ensuring a custom service uses the same existing field.
        services: [
          values.services === "Other" ? otherService.trim() : values.services,
        ],
      };
      try {
        const response = await fetch("http://localhost:8080/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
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
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minEventDate = [
    tomorrow.getFullYear(),
    String(tomorrow.getMonth() + 1).padStart(2, "0"),
    String(tomorrow.getDate()).padStart(2, "0"),
  ].join("-");

  return (
    <section className="contact-page relative isolate overflow-hidden">
      <div className="contact-orb contact-orb-one" aria-hidden="true" />
      <div className="contact-orb contact-orb-two" aria-hidden="true" />
      <div className="contact-inner relative z-10">
        <div className="contact-info lg:sticky lg:top-28">
          <h1 className="contact-heading">Let's plan something beautiful.</h1>
          <p className="contact-subtext">
            Tell us a little about your event and we'll get back to you within
            24 hours with next steps.
          </p>
          <InfoCard
            Icon={FiMapPin}
            title="Visit Us"
            text="Tirunelveli, Tamil Nadu, India"
            href="https://maps.app.goo.gl/Mx5y81WPpKBbkbtc8?g_st=ic"
          />
          <InfoCard
            Icon={FiMail}
            title="Email Us"
            text="hello@ringsandpromises.com"
            href="https://mail.google.com/mail/?view=cm&fs=1&to=hello@ringsandpromises.com&su=Event%20Enquiry"
          />
          <InfoCard
            Icon={FiPhone}
            title="Call Us"
            text="+91 98765 43210"
            href="tel:+918610735440"
          />
        </div>
        <form
          className="contact-form bg-white/90 backdrop-blur-sm"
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
          {formik.values.eventType === "Other" && (
            <Field
              label="Please specify the event type"
              name="otherEventType"
              placeholder="Enter your event type"
              formik={formik}
              error={fieldError("otherEventType")}
              className="other-event-field"
            />
          )}
          <div className="form-row">
            <Field
              label="Preferred Event Date"
              name="eventDate"
              type="date"
              formik={formik}
              min={minEventDate}
              error={fieldError("eventDate")}
            />
            <SelectField
              label="Estimated Guest Count"
              name="guestCount"
              placeholder="Select range"
              formik={formik}
              error={fieldError("guestCount")}
              options={["Under 50", "50–100", "100–200", "200–500", "500+"]}
            />
          </div>
          <div className="form-row">
            <SelectField
              label="Venue Preference"
              name="venuePreference"
              formik={formik}
              error={fieldError("venuePreference")}
              options={["Indoor", "Outdoor", "Destination", "Not decided yet"]}
            />
            <SelectField
              label="Budget Range"
              name="budgetRange"
              placeholder="Select range"
              formik={formik}
              error={fieldError("budgetRange")}
              options={["Under ₹2L", "₹2L – ₹5L", "₹5L – ₹10L", "₹10L+"]}
            />
          </div>
          <div className="form-field">
            <label>Services Needed</label>
            <div className="checkbox-grid">
              {services.map((service) => (
                <label key={service} className="checkbox-pill">
                  <input
                    type="radio"
                    name="services"
                    value={service}
                    checked={formik.values.services === service}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                  />
                  {service}
                </label>
              ))}
            </div>
            {formik.values.services === "Other" && (
              <Field
                label="Please specify the service"
                name="otherService"
                placeholder="Describe the service you need"
                formik={formik}
                error={fieldError("otherService")}
                className="conditional-field"
              />
            )}
            {fieldError("services") && (
              <p className="field-error">{formik.errors.services}</p>
            )}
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

function InfoCard({ Icon, title, text, href }) {
  return (
    <div className="info-card">
      <Icon className="info-icon" />
      <div>
        <h4>{title}</h4>
        {href ? (
          <a href={href} target="_blank" rel="noopener noreferrer">
            {text}
          </a>
        ) : (
          <p>{text}</p>
        )}
      </div>
    </div>
  );
}
function Field({
  label,
  name,
  type = "text",
  placeholder,
  formik,
  error,
  onChangeOverride,
  min,
  className = "",
}) {
  return (
    <div className={`form-field ${className}`.trim()}>
      <label htmlFor={name}>{label}</label>
      <input
        id={name}
        className="transition duration-200"
        type={type}
        name={name}
        value={formik.values[name]}
        onChange={onChangeOverride || formik.handleChange}
        onBlur={formik.handleBlur}
        placeholder={placeholder}
        min={min}
        max={type === "date" ? "2100-12-31" : undefined}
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
      <Select
        inputId={name}
        instanceId={name}
        classNamePrefix="modern-select"
        className="modern-select"
        options={options.map((option) => ({ value: option, label: option }))}
        value={
          formik.values[name]
            ? { value: formik.values[name], label: formik.values[name] }
            : null
        }
        onChange={(selectedOption) =>
          formik.setFieldValue(name, selectedOption?.value ?? "")
        }
        onBlur={() => formik.setFieldTouched(name, true)}
        placeholder={placeholder}
        isSearchable={false}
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
