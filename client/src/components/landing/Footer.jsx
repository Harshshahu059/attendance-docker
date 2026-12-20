import { FaFacebook } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";
import { SiGmail } from "react-icons/si";
import { BsGithub } from "react-icons/bs";
import "./style/Footer.css";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* <div className="footer-grid">
          <FooterColumn
            title="Product"
            links={["Features", "Pricing", "Dashboard", "Integrations"]}
          />
          <FooterColumn
            title="Company"
            links={["About Us", "Careers", "Blog", "Press Kit"]}
          />
          <FooterColumn
            title="Support"
            links={["Help Center", "Documentation", "Contact Us", "System Status"]}
          />
          <FooterColumn
            title="Legal"
            links={["Privacy Policy", "Terms of Service", "Security", "Compliance"]}
          />
        </div> */}

        <div className="footer-bottom">
          <div className="footer-brand">
            <div className="logo-box">P</div>
            <div>
              <div className="brand-name">Presentra</div>
              <div className="copyright">
                {/* Developed by  ᎻᎯᏒᏕᎻ */}
                Developed by Harsh, Krishna, Kalyani
              </div>
            </div>
          </div>

          <div className="social-links">
            <SocialIcon link="https://github.com/Harshshahu059">
              <BsGithub size={18} />
            </SocialIcon>
            <SocialIcon link="https://linkedin.com/in/harsh-shahu-3a263635b">
              <FaXTwitter size={18} />
            </SocialIcon>
            <SocialIcon link="https://linkedin.com/in/harsh-shahu-3a263635b">
              <FaLinkedin size={18} />
            </SocialIcon>
            <SocialIcon link="https://www.instagram.com/shahu_harsh?igsh=Z2YxcnVkNm9tY210">
              <FaInstagram size={18} />
            </SocialIcon>
            <SocialIcon link="https://mail.google.com/mail/?view=cm&fs=1&to=presentra059@gmail.com">
              <SiGmail size={18} />
            </SocialIcon>
          </div>
        </div>

      </div>
    </footer>
  );
}

function FooterColumn({ title, links }) {
  return (
    <div className="footer-column">
      <h4>{title}</h4>
      <ul>
        {links.map((link, index) => (
          <li key={index}>
            <a href="#">{link}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SocialIcon({ children, link }) {
  return (
    <a href={link} className="social-icon">
      {children}
    </a>
  );
}