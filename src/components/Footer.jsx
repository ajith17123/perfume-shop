import '../assets/style/Footer.css';
import {Link} from "react-router-dom";
import {NavHashLink} from "react-router-hash-link";
import AOS from 'aos';
import 'aos/dist/aos.css';

function Footer () {

    return (

        <footer className="footer-sec bg-dark text-white pt-5 pb-3">
      <div className="container px-lg-5">
        <div className="row gy-4">
          
          <div className="col-lg-4 col-md-6">
            <h4 className="footer-brand mb-3">Bellavita</h4>
            <p className="text-white-50">
              Discover the essence of luxury and elegance. We provide the finest collection of perfumes and home decor to elevate your lifestyle.
            </p>
            <div className="footer-social d-flex gap-3 mt-3 justify-content-center">
              <a href="#" className="text-white"><i className="bi bi-facebook"></i></a>
              <a href="#" className="text-white"><i className="bi bi-instagram"></i></a>
              <a href="#" className="text-white"><i className="bi bi-twitter-x"></i></a>
            </div>
          </div>

          <div className="col-lg-2 col-md-6">
            <h5 className="mb-3">Shop</h5>
            <ul className="list-unstyled footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/product">Perfumes</Link></li>
              <li><Link to="/about">Our Story</Link></li>
              <li><Link to="/login">My Account</Link></li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-6">
            <h5 className="mb-3">Support</h5>
            <ul className="list-unstyled footer-links">
              <li><Link to="/">Track Order</Link></li>
              <li><Link to="/">FAQs</Link></li>
              <li><Link to="/">Cancel Order</Link></li>
              <li><Link to="/">Help Center</Link></li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-6">
            <h5 className="mb-3">Contact Us</h5>
            <ul className="list-unstyled text-white-50 footer-contact">
              <li className="mb-2">
                <i className="bi bi-geo-alt me-2"></i> Bellavita, Chennai, India
              </li>
              <li className="mb-2">
                <i className="bi bi-envelope me-2"></i> support@bellavita.com
              </li>
              <li className="mb-2">
                <i className="bi bi-telephone me-2"></i> +91 9585266325
              </li>
            </ul>
          </div>

        </div>

        <hr className="my-4 text-white-50" />

        <div className="row">
      <div className="col-12 text-center">
        <p className="mb-2 text-white-50 small">
          &copy; Bellavita. All rights reserved.
        </p>
    
        <div className="payment-icons d-flex justify-content-center gap-2">
          <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="payment" width="40" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="payment" width="40" />
        </div>
      </div>
    </div>
  </div>
    </footer>

)
}

export default Footer;