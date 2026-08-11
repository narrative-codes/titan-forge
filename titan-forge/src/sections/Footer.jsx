import './Footer.css';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer id="footer" className="tf-footer">
      <div className="tf-footer__top">
        <div className="tf-footer__brand">
          <span className="tf-footer__logo">
            TITAN<span>FORGE</span>
          </span>
          <p>Forge a stronger you — one rep at a time.</p>
        </div>

        <div className="tf-footer__col">
          <h3>Location</h3>
          {/* Temporary — replace with the real gym address */}
          <p>Street 12, Susan Road, Faisalabad, Punjab, Pakistan</p>
        </div>

        <div className="tf-footer__col">
          <h3>Contact</h3>
          {/* Temporary — replace with the real contact number */}
          <p>
            <a href="tel:+923001234567">+92 300 1234567</a>
          </p>
          <p>
            <a href="mailto:info@titanforge.gym">info@titanforge.gym</a>
          </p>
        </div>

        <div className="tf-footer__col">
          <h3>Hours</h3>
          <p>Mon – Sat: 6:00 AM – 11:00 PM</p>
          <p>Sunday: 8:00 AM – 9:00 PM</p>
        </div>
      </div>

      <div className="tf-footer__bottom">
        <span>© {year} Titan Forge. All rights reserved.</span>
      </div>
    </footer>
  );
};

export default Footer;
