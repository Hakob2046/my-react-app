import React, { useState } from "react";
import "./ContactFormUseState.css";

const ContactFormUseState = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
     console.log("Form Data:", formData); 
    setSubmitted(true);
  };

  return (
    <div className="contact-form">
      <h2>Contact Form (useState)</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" value={formData.name} onChange={handleChange} />
        <input name="email" placeholder="Email" value={formData.email} onChange={handleChange} />
        <textarea name="message" placeholder="Message" value={formData.message} onChange={handleChange} />
        <button type="submit">Submit</button>
      </form>

      {submitted && (
        <div className="submitted-data">
          <h3>Submitted Data:</h3>
          <p><strong>Name:</strong> {formData.name}</p>
          <p><strong>Email:</strong> {formData.email}</p>
          <p><strong>Message:</strong> {formData.message}</p>
        </div>
      )}
    </div>
  );
};

export default ContactFormUseState;
