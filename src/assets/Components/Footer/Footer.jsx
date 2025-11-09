import "./footer.css"
import { FaFacebookF } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaTiktok } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { useLocation } from "react-router-dom";

const Footer = () => {
  const location = useLocation(); 

  if (location.pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <footer>
      <div className="footersec">
        <div className="footsecbox">
          <div className="aboutsec">
            <h4>ABOUT</h4>
            <p>
              If you need to get high quality cosmetics at affordable prices,
              Chantalle is the right place for you! Here you can find wide
              assortment of world famous brands and find what you need. Our
              mission is to deliver every woman a piece of beauty to make her
              happy and to highlight her beauty and personal individuality by
              means of cosmetics.If you need to get high quality cosmetics at
              affordable prices.
            </p>
          </div>

          <div className="pagesec">
            <h4>PAGES</h4>
            <a href="#" className="write">Home</a>
            <p>Blog</p>
            <p>Shop</p>
            <p>Gallery</p>
            <p>Contact us</p>
          </div>

          <div className="pagesec">
            <h4>COLLECTIONS</h4>
            <p>Cleansing</p>
            <p>Toning</p>
            <p>Hydrating</p>
            <p>Purifying</p>
            <p>Nourishing</p>
          </div>
        </div>

        <hr />

        <div className="endfooter">
          <div className="endfootersec">
            <img
              src="https://ld-wp73.template-help.com/woocommerce/prod_16812/v4/wp-content/uploads/2020/02/footer-logo.png"
              alt=""
            />
            <div className="rights">
              <a href="#">ZEMEZ</a>
              <span> ©. All rights reserved.</span>
            </div>
            <div className="sosialmedia">
              <FaFacebookF />
              <FaXTwitter />
              <FaTiktok />
              <FaInstagram />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
