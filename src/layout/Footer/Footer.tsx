import { Link } from "react-router-dom";
import "./Footer.scss";

const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/riseupcommunication?igsh=MXA0M2toeXI2d2QzZQ==",
  tiktok: "https://www.tiktok.com/@riseupcommunication?_r=1&_t=ZN-95QhH7Lp6UY",
  facebook: "https://www.facebook.com/share/19qTadnCRB/?mibextid=wwXIfr",
};

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        {/* Bloc 1 — Logo + titre + texte */}
        <div className="footer__brand">
          <div className="footer__brand-top">
            <img className="footer__logo" src="/logo-riseup.svg" alt="Logo Rise up Communication" />
            <span className="footer__brand-name">Rise up Communication</span>
          </div>
          <p className="footer__brand-text">
            Clarté, cohérence, fiabilité, <br></br>Nous accompagnons vos projets dans toutes leurs dimensions, avec
            méthode et exigence.
          </p>
        </div>

        {/* Bloc 2 — Liens */}
        <div className="footer__links">
          {/* <h4 className="footer__heading">Liens</h4> */}
          <ul>
            <li>
              <Link to="/support-communication">Support de communication</Link>
            </li>
            <li>
              <Link to="/broderie">Personnalisation de textile</Link>
            </li>
            <li>
              <Link to="/community-management">Community management</Link>
            </li>
            <li>
              <Link to="/identite-visuelle">Identité visuelle</Link>
            </li>
            <li>
              <Link to="/consulting">Consulting</Link>
            </li>
          </ul>
        </div>

        {/* Bloc 3 — Contact */}
        <div className="footer__contact">
          <h4 className="footer__heading">Contacts</h4>
          <a
            className="footer__email"
            href={`mailto:AGENCERISEUPCOM@GMAIL.COM?subject=Demande%20de%20rendez-vous&body=Bonjour%2C%0A%0AJe%20souhaiterai%20en%20savoir%20plus%20sur%20%5Bremplacer%20par%20le%20domaine%20m%C3%A9tier%20souhait%C3%A9%5D.%0A%0AMon%20projet%20est%20le%20suivant%20%3A%0A%5BBien%20d%C3%A9tailler%20le%20projet%20attendu%2C%20nombre%20d%27%C3%A9l%C3%A9ments...%5D%0A%0ACordialement%2C`}
          >
            AGENCERISEUPCOM@GMAIL.COM
          </a>
          <p className="footer__address">
            Tel: <a className="footer__phone" href="tel:+33645244619">+33 6 45 24 46 19</a>
          </p>
          <div className="footer__socials">
            {/* Instagram */}
            <a href={SOCIAL_LINKS.instagram} aria-label="Instagram" target="_blank" rel="noopener noreferrer">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
              </svg>
            </a>
            {/* TikTok */}
            <a href={SOCIAL_LINKS.tiktok} aria-label="TikTok" target="_blank" rel="noopener noreferrer">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z" />
              </svg>
            </a>
            {/* Facebook */}
            <a href={SOCIAL_LINKS.facebook} aria-label="Facebook" target="_blank" rel="noopener noreferrer">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <span>® Powered by Rise up Communication</span>
      </div>
    </footer>
  );
}
