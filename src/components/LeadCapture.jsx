import { useState } from 'react';

export default function LeadCapture({ onSubmit, submitted }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '' });
  const [errors, setErrors] = useState({});

  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = 'Please enter your name.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = 'Please enter a valid email address.';
    if (!form.phone.trim()) e.phone = 'Please enter your phone number.';
    return e;
  }

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length > 0) {
      setErrors(e2);
      return;
    }
    onSubmit();
  }

  if (submitted) {
    return (
      <section className="lead-capture">
        <div className="container">
          <div className="confirmation-card">
            <div className="confirmation-icon">OK</div>
            <h3>You're all set!</h3>
            <p>
              Thanks. Your information has been received, and Martin from Astin Mortgage will follow
              up with your next-step conversation.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="lead-capture">
      <div className="container">
        <div className="lead-card">
          <p className="section-kicker">Next move</p>
          <h2>Turn the score into a buying plan.</h2>
          <p className="lead-subtext">
            No obligation. We will use your score to talk through what to fix, what to verify, and
            whether a lender review makes sense now.
          </p>

          <div className="call-preview" aria-label="Strategy call topics">
            <span>Payment comfort</span>
            <span>Cash to close</span>
            <span>Timeline</span>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <div className={`form-field${errors.name ? ' form-field--error' : ''}`}>
              <label htmlFor="lead-name">Full Name</label>
              <input
                id="lead-name"
                type="text"
                placeholder="Jane Smith"
                value={form.name}
                onChange={(e) => handleChange('name', e.target.value)}
                autoComplete="name"
              />
              {errors.name && <span className="field-error">{errors.name}</span>}
            </div>

            <div className={`form-field${errors.email ? ' form-field--error' : ''}`}>
              <label htmlFor="lead-email">Email Address</label>
              <input
                id="lead-email"
                type="email"
                placeholder="jane@example.com"
                value={form.email}
                onChange={(e) => handleChange('email', e.target.value)}
                autoComplete="email"
              />
              {errors.email && <span className="field-error">{errors.email}</span>}
            </div>

            <div className={`form-field${errors.phone ? ' form-field--error' : ''}`}>
              <label htmlFor="lead-phone">Phone Number</label>
              <input
                id="lead-phone"
                type="tel"
                placeholder="(555) 123-4567"
                value={form.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                autoComplete="tel"
              />
              {errors.phone && <span className="field-error">{errors.phone}</span>}
            </div>

            <button className="btn btn-primary btn-large btn-full" type="submit">
              <span>Request My Strategy Call</span>
              <span aria-hidden="true" className="btn-icon">-&gt;</span>
            </button>
          </form>

          <p className="privacy-note">
            Your information is private and will never be shared or sold.
          </p>
        </div>
      </div>
    </section>
  );
}
