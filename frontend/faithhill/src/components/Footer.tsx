import { Link } from "react-router-dom";
import { CHURCH, SOCIALS } from "../copy";
import { Logo } from "./Header";
import { useModals } from "./modals";

export default function Footer({ serviceLabel }: { serviceLabel: string }) {
  const { openHello, openSubscribe } = useModals();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="brand-link">
              <Logo />
              <span className="brand-name">{CHURCH.name}</span>
            </Link>
            <p className="footer-times">{serviceLabel}</p>
            <p className="footer-invite">
              No matter the situation, you can always feel free to reach out — even
              if it&rsquo;s just to say hi 👋
            </p>
            <div className="footer-actions">
              <button type="button" className="btn-pill" onClick={openHello}>
                Say Hello
              </button>
              <Link to="/next-steps" className="btn-pill btn-outline on-dark">
                Take Your Next Step
              </Link>
            </div>
            <address className="footer-contact">
              <a href={`mailto:${CHURCH.email}`}>{CHURCH.email}</a>
              <a href={`tel:${CHURCH.phone.replace(/\s/g, "")}`}>{CHURCH.phone}</a>
              <span className="footer-address">
                {CHURCH.addressLines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </span>
            </address>
          </div>

          <nav className="footer-nav" aria-label="Footer">
            <div className="footer-col">
              <h5>Visit</h5>
              <ul>
                <li><Link to="/visit">Plan A Visit</Link></li>
                <li><Link to="/team">Staff &amp; Leaders</Link></li>
                <li><Link to="/messages">Messages</Link></li>
                <li><Link to="/next-steps">Next Steps</Link></li>
              </ul>
            </div>

            <div className="footer-col">
              <h5>Learn More</h5>
              <ul>
                <li><Link to="/about">About Us</Link></li>
                <li><Link to="/calendar">Calendar</Link></li>
                <li><Link to="/give">Give</Link></li>
              </ul>
            </div>

            <div className="footer-col">
              <h5>Social Media</h5>
              <ul>
                {SOCIALS.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noreferrer">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-col">
              <h5>Stay Updated</h5>
              <ul>
                <li>
                  <button type="button" className="linklike" onClick={openSubscribe}>
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden
                         stroke="currentColor" strokeWidth="1.8">
                      <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
                      <path d="M3 7l9 6 9-6" strokeLinecap="round" />
                    </svg>
                    Subscribe to Weekly Updates
                  </button>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {CHURCH.fullName}. All rights reserved.
          </span>
          <span>Built with faith, hope &amp; love.</span>
        </div>
      </div>
    </footer>
  );
}
