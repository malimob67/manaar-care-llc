import "./App.css";
import styles from "./styles";
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

function App() {
  const formRef = useRef();
  const [state, setState] = useState({
    loading: false,
    success: false,
    error: false
  });

  const sendEmail = async (e) => {
  e.preventDefault();

  const form = formRef.current;
  if (!form) return;

  setState({ loading: true, success: false, error: false });

  try {
    await emailjs.sendForm(
      "service_y44fhls",
      "template_mhqzouk",
      form,
      "MxaatCXUDr1EQ4gDB"
    );

    setState({ loading: false, success: true, error: false });
    form.reset();

    setTimeout(() => {
      setState((s) => ({ ...s, success: false }));
    }, 4000);

  } catch (err) {
    console.error("EmailJS Error:", err);

    setState({ loading: false, success: false, error: true });

    setTimeout(() => {
      setState((s) => ({ ...s, error: false }));
    }, 4000);
  }
};

  return (
    <div style={styles.page}>

      {/* TOP BAR */}
      <header style={styles.nav}>
        <h2 style={{ margin: 0 }}>Manaar Care LLC</h2>
        <span style={styles.badge}>Ohio Licensed Provider</span>
      </header>

      {/* HERO */}
      <section style={styles.hero}>
        <h1 style={styles.heroTitle}>
          Compassionate Care. Professional Support.
        </h1>

        <p style={styles.heroText}>
          Home care services focused on dignity, independence, and trust across Ohio.
        </p>

        <div style={styles.heroButtons}>
  
  <a href="tel:6142076136">
    <button style={styles.primaryBtn}>
      Call Now
    </button>
  </a>

  <a href="mailto:teyseer24@gmail.com">
    <button
      style={styles.secondaryBtn}
      onMouseEnter={(e) => {
        e.target.style.background = "#f1f5f9";
      }}
      onMouseLeave={(e) => {
        e.target.style.background = "white";
      }}
    >
      Email Us
    </button>
  </a>

</div>
      </section>
{/* TRUST STRIP */}
<section style={styles.trustStrip}>
  <div style={styles.trustItem}>✔ Licensed Provider</div>
  <div style={styles.trustItem}>✔ Background Checked</div>
  <div style={styles.trustItem}>✔ Reliable & On-Time</div>
  <div style={styles.trustItem}>✔ Person-Centered Care</div>
</section>
      {/* SERVICES */}
      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>Core Services</h2>

        <div style={styles.grid}>
  {services.map((s, i) => (
    <div key={i} style={styles.card}>
      <div style={styles.icon}>💙</div>
      <div>{s}</div>
    </div>
  ))}
</div>
      </section>

      {/* ABOUT */}
      <section style={styles.about}>
        <h2>About Manaar Care LLC</h2>
        <p>
          We provide structured, reliable, and compassionate home care services
          across Ohio. Our focus is safety, independence, and personalized support plans.
        </p>
      </section>
{/* CTA SECTION */}
<section style={styles.cta}>
  <h2>Need Care Immediately?</h2>
  <p>We are currently accepting new clients in Ohio.</p>

  <div style={{ marginTop: "20px" }}>
    <a href="tel:6142076136">
      <button style={styles.primaryBtn}>Call Now</button>
    </a>
  </div>
</section>
{/* TESTIMONIALS */}
<section style={styles.section}>
  <h2 style={styles.sectionTitle}>What Clients Say</h2>

  <div style={styles.grid}>
    <div style={styles.testimonial}>
      “Very reliable and caring. Always on time and professional.”
    </div>

    <div style={styles.testimonial}>
      “Helped my family tremendously. Highly recommend Manaar Care.”
    </div>

    <div style={styles.testimonial}>
      “Compassionate and trustworthy service every time.”
    </div>
  </div>
</section>
      {/* FORM */}
      <section style={styles.formSection}>
        <h2 style={{ textAlign: "center" }}>Request Services</h2>

        <form ref={formRef} onSubmit={sendEmail} style={styles.form}>

         <input name="user_name" required placeholder="Full Name" style={styles.input} />

<input name="user_phone" required placeholder="Phone Number" style={styles.input} />

<input name="user_email" required type="email" placeholder="Email Address" style={styles.input} />

<textarea
  name="message"
  required
  placeholder="Describe care needs..."
  rows="5"
  style={styles.textarea}
/>

          <button
            type="submit"
            disabled={state.loading}
            style={{
              ...styles.submitBtn,
              opacity: state.loading ? 0.7 : 1,
              cursor: state.loading ? "not-allowed" : "pointer"
            }}
          >
            {state.loading ? "Processing Request..." : "Submit Request"}
          </button>
        </form>

        {state.success && (
          <div style={styles.success}>
            ✔ Request received. Our team will contact you within 24 hours.
          </div>
        )}

        {state.error && (
          <div style={styles.error}>
            ✖ Something went wrong. Please try again.
          </div>
        )}
      </section>

      {/* FOOTER */}
      <footer style={styles.footer}>
        <p>📞 614-207-6136</p>
        <p>📧 teyseer24@gmail.com</p>
        <p>📍 Columbus, Ohio</p>
      </footer>

    </div>
  );
}

/* DATA */
const services = [
  "Homemaker Personal Care (HPC)",
  "Shared Living",
  "Non-Medical Transportation (NMT)",
  "Residential Respite",
  "Community Transition",
  "Participant Directed HPC"
];
export default App;
