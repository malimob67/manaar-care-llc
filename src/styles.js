const styles = {
  page: {
    fontFamily: "Arial",
    background: "#f4f6fb",
    color: "#111"
  },

  nav: {
    background: "white",
    color: "#0b1220",
    padding: "18px 40px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 2px 10px rgba(0,0,0,0.08)"
  },

  badge: {
    fontSize: "12px",
    background: "#e0ecff",
    color: "#1e3a8a",
    padding: "6px 10px",
    borderRadius: "20px"
  },

  hero: {
    padding: "120px 20px 90px 20px",
    textAlign: "center",
    background: "linear-gradient(135deg, #e8f0ff, #f8fafc)",
    color: "#0b1220"
  },

  heroTitle: {
    fontSize: "44px",
    fontWeight: "800",
    lineHeight: "1.2",
    marginBottom: "15px"
  },

  heroText: {
    maxWidth: "700px",
    margin: "0 auto 20px auto",
    fontSize: "18px",
    color: "#334155",
    lineHeight: "1.6"
  },

  heroButtons: {
    marginTop: "30px",
    display: "flex",
    justifyContent: "center",
    gap: "12px",
    flexWrap: "wrap"
  },

  primaryBtn: {
    padding: "14px 22px",
    background: "#22c55e",
    border: "none",
    borderRadius: "10px",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer"
  },

  secondaryBtn: {
    padding: "14px 22px",
    background: "white",
    border: "1px solid #cbd5e1",
    borderRadius: "10px",
    color: "#0b1220",
    fontWeight: "bold"
  },

  section: {
    maxWidth: "1100px",
    margin: "auto",
    padding: "70px 20px"
  },

  sectionTitle: {
    textAlign: "center",
    fontSize: "32px"
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "20px",
    marginTop: "30px"
  },

  card: {
    background: "white",
    padding: "22px",
    borderRadius: "14px",
    boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
    textAlign: "center"
  },

  about: {
    padding: "60px 20px",
    textAlign: "center",
    maxWidth: "800px",
    margin: "auto",
    color: "#444"
  },

  trustStrip: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    padding: "20px",
    background: "#ffffff",
    flexWrap: "wrap",
    fontSize: "14px",
    borderBottom: "1px solid #eee"
  },

  trustItem: {
    background: "#f1f5f9",
    padding: "10px 15px",
    borderRadius: "20px"
  },

  icon: {
    fontSize: "28px",
    marginBottom: "10px"
  },

  cta: {
    background: "#1e3a8a",
    color: "white",
    textAlign: "center",
    padding: "60px 20px",
    marginTop: "40px"
  },

  testimonial: {
    background: "white",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
    fontStyle: "italic"
  },

  formSection: {
    maxWidth: "800px",
    margin: "80px auto",
    padding: "40px 20px",
    background: "white",
    borderRadius: "16px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)"
  },

  input: {
    width: "100%",
    padding: "12px",
    marginBottom: "12px",
    borderRadius: "8px",
    border: "1px solid #ddd"
  },

  textarea: {
    width: "100%",
    padding: "12px",
    marginBottom: "15px",
    borderRadius: "8px",
    border: "1px solid #ddd"
  },

  submitBtn: {
    width: "100%",
    padding: "14px",
    background: "#0b1220",
    color: "white",
    border: "none",
    borderRadius: "10px",
    fontWeight: "bold"
  },

  footer: {
    background: "#0b1220",
    color: "white",
    padding: "50px 20px",
    textAlign: "center",
    marginTop: "60px"
  }
};

export default styles;