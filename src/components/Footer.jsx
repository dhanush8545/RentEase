import React from "react";
import { Link } from "react-router-dom";
import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight
} from "lucide-react";
function Footer() {
  return (
    <footer className="footer" id="about">

      <div className="footer-content">

        {/* BRAND */}
        <div className="footer-brand">
          <h2>
            RentEase<span>.</span>
          </h2>

          <p>
            Making comfortable living affordable through
            smarter rental solutions. Rent furniture and
            appliances without the burden of ownership.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div className="footer-links">
          <h3>Quick Links</h3>

          <Link to="/">Home <ArrowUpRight size={14} /></Link>
          <Link to="/products">Products <ArrowUpRight size={14} /></Link>
          <Link to="/cart">My Cart <ArrowUpRight size={14} /></Link>
          <Link to="/profile">My Account <ArrowUpRight size={14} /></Link>
        </div>

        {/* CUSTOMER SUPPORT */}
        <div className="footer-links">
          <h3>Customer Support</h3>

          <a href="mailto:support@rentease.com">Contact Us</a>
          <a href="#about">About Us</a>
          <a href="#about">FAQs</a>
          <a href="#about">Rental Policy</a>
        </div>

        {/* CONTACT */}
        <div className="footer-contact">
          <h3>Get In Touch</h3>

          <p>
            <Mail size={17} />
            support@rentease.com
          </p>

          <p>
            <Phone size={17} />
            +91 XXXXX XXXXX
          </p>

          <p>
            <MapPin size={17} />
            Kerala, India
          </p>
        </div>

      </div>

      <div className="copyright">
        <p>© 2026 RentEase. All Rights Reserved.</p>
        <p>Designed for Better Living.</p>
      </div>

    </footer>
  );
}

export default Footer;