import React from "react";
import "../styles/CommonPages.css";
import "../styles/Contact.css";

export default function Contact() {
  function handleSubmit(e) {
    e.preventDefault();
    alert("Message sent (not really)!");
  }

  return (
    <main className="page-content new-contact" tabIndex={-1}>
      <h1>Contact Us</h1>
      <form onSubmit={handleSubmit} className="contact-form" noValidate>
        <label htmlFor="name">Name</label>
        <input id="name" type="text" required aria-required="true" />

        <label htmlFor="email">Email</label>
        <input id="email" type="email" required aria-required="true" />

        <label htmlFor="message">Message</label>
        <textarea id="message" rows={5} required aria-required="true" />

        <button type="submit">Send</button>
      </form>
    </main>
  );
}
