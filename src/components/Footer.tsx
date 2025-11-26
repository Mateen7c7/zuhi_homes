import { Link } from "react-router-dom";
import { Facebook, Instagram, Phone, MapPin } from "lucide-react";
import logo from "@/assets/zuhi-logo.png";

const Footer = () => {
  return (
    <footer className="bg-wood text-cream py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <img src={logo} alt="Zuhi Homes" className="h-20 w-auto mb-3" />
            <p className="text-sm text-cream/90 mb-2 font-light tracking-wide italic">Dream Craft luxury</p>
            <p className="text-cream/80 mb-4">
              Transforming spaces with timeless furniture pieces that blend elegance and comfort.
            </p>
            <div className="flex gap-4">
              <a href="https://www.facebook.com/share/1CvGKTsYan/" target="_blank" rel="noopener noreferrer" className="text-cream/80 hover:text-cream transition-colors" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="https://www.instagram.com/zuhihomes/" target="_blank" rel="noopener noreferrer" className="text-cream/80 hover:text-cream transition-colors" aria-label="Instagram">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-cream/80 hover:text-cream transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-cream/80 hover:text-cream transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-cream/80 hover:text-cream transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Categories</h4>
            <ul className="space-y-2">
              <li className="text-cream/80">Sofas</li>
              <li className="text-cream/80">Wardrobes</li>
              <li className="text-cream/80">Beds</li>
              <li className="text-cream/80">Benches</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-cream/80">
                <MapPin size={18} className="mt-1 flex-shrink-0" />
                <span>Oppt to Pista House, Mr Idly road, Kallur, Kurnool, Andhra Pradesh 518003</span>
              </li>
              <li className="flex items-center gap-2 text-cream/80">
                <Phone size={18} />
                <span>+919160093400</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-cream/20 pt-8 text-center text-cream/60">
          <p>&copy; {new Date().getFullYear()} Zuhi Homes. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
