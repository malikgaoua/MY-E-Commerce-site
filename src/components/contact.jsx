import { Mail, Phone, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <div className="contact-container">
      <h1 className="contact-title">📡 Contact GameStore</h1>

      <p className="contact-subtitle">
        Got a question? A bug to report? Or just want to say hi?  
        We’re here for you — just like a co-op partner!
      </p>

      <div className="contact-cards">
        <div className="contact-card">
          <Phone className="contact-icon" />
          <h2>Phone</h2>
          <p>📞 213782522003</p>
        </div>

        <div className="contact-card">
          <Mail className="contact-icon" />
          <h2>Email</h2>
          <p>
            <a href="mailto:medicgawa205.conf" className="contact-link">
              malikgaoua205@gmail.com
            </a>
          </p>
        </div>

        <div className="contact-card">
          <MapPin className="contact-icon" />
          <h2>Location</h2>
          <p>🌍 Gamer's HQ — AADL 3000 logments Baba Hassen </p>
        </div>
      </div>
    </div>
  );
}
