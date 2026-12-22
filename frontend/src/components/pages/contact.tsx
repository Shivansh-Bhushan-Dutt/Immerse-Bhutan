import { contact } from "@/data/contact";
import credits from "../../../public/images/regions/credits.json";
import { FormBlock } from "../forms/enquiry-form";
import { Newsletter } from "../newsletter";
import { Link } from "../ui";

export function ContactPage() {
  const banner = "/images/regions/punakha-dzong.webp";
  const photoCredit = credits.find((item) => item.image === banner)!;
  return (
    <main className="contact-page">
      <div className="contact-banner">
        <img src={banner} alt="Punakha Dzong beside the river in Bhutan" width={1920} height={800} fetchPriority="high" />
      </div>
      <header className="contact-introduction">
        <h1>Contact Us</h1>
        <p className="contact-lead">A quick travel question, a new journey or an idea for working together—whether you are travelling for pleasure or joining us as a partner, we would love to hear from you.</p>
        <p>Reach out via <a href={`mailto:${contact.email}`}>{contact.email}</a> or fill out the contact form. Let’s exchange ideas and begin shaping your journey to Bhutan.</p>
      </header>
      <div className="contact-shell contact-columns">
        <div className="contact-details">
          <section aria-labelledby="contact-address-heading">
            <h2 id="contact-address-heading">Our Address</h2>
            <address>{contact.address.split("\n").map((line) => <span key={line}>{line}</span>)}</address>
            <p>{contact.directions}</p>
          </section>
          <section aria-labelledby="contact-phone-heading">
            <h2 id="contact-phone-heading">Call Us</h2>
            <a href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`}>{contact.phone}</a>
            <p>{contact.hours}</p>
          </section>
          <section aria-labelledby="contact-email-heading">
            <h2 id="contact-email-heading">Email</h2>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <p>Questions, ideas and plans are all welcome. Tell us what you have in mind and we’ll help you take the next step.</p>
          </section>
        </div>
        <section id="contact-enquiry" className="contact-enquiry" aria-label="Contact enquiry form">
          <FormBlock contactPage />
        </section>
      </div>
      {/* <details className="contact-shell destination-photo-credits">
        <summary>Photograph credit</summary>
        <p><a href={photoCredit.source} target="_blank" rel="noreferrer">{photoCredit.title}</a> by {photoCredit.author}, <a href={photoCredit.licenseUrl} target="_blank" rel="noreferrer">{photoCredit.license}</a>. Resized and cropped for display.</p>
      </details> */}
      <nav className="destination-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Contact</span></nav>
      <Newsletter />
    </main>
  );
}
