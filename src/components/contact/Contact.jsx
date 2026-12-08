import "./Contact.css";

function Contact() {
  return (
    <section className="contact" id="contact">
      <p className="contact-title">Follow US</p>
      <h2>Have an inquiry?<br />Text or call and ask Something.</h2>
      <p>☎　+8801742-527137</p>
      <p>✉　mdmaksedur17@gmail.com</p>
      <div className="socials">
        <a href="#contact" aria-label="X">𝕏</a>
        <a href="#contact" aria-label="Facebook">f</a>
        <a href="#contact" aria-label="Instagram">◎</a>
        <a href="#contact" aria-label="LinkedIn">in</a>
      </div>
    </section>
  );
}

export default Contact;