'use client';
import "./header.css";
import { SlBasket } from "react-icons/sl";
import { GoHeart } from 'react-icons/go';
import { IoPersonOutline } from 'react-icons/io5';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { useEffect, useState } from "react";
import axios from "axios";
import { logout } from "../../GlobalRedux/Log in/FormLoginSlice";

const Header = () => {
  const { productIds } = useSelector((state) => state.addCard || { productIds: [] });
  const cartCount = productIds.length;

  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const savedUser = JSON.parse(localStorage.getItem('user') || "null");
  const userId = savedUser || null;

  const [userData, setUserData] = useState(null);

  // API-dən istifadəçi məlumatını fetch edirik
  useEffect(() => {
    const fetchUser = async () => {
      if (!userId) return;
      try {
        const res = await axios.get(`https://678536e71ec630ca33a7b680.mockapi.io/product/${userId}`);
        setUserData(res.data);
      } catch (err) {
        console.error("Error fetching user:", err);
      }
    };
    fetchUser();
  }, [userId]);

  const handleLogout = () => {
    dispatch(logout());
    localStorage.removeItem('user');
    setUserData(null);
    navigate('/login');
  };

  if (location.pathname.startsWith("/admin")) return null;

  return (
    <header>
      <div className="headersec">
        <div className="oneheadersec">
          <img
            src="https://ld-wp73.template-help.com/woocommerce/prod_16812/v4/wp-content/uploads/2020/02/footer-logo.png"
            alt="logo"
          />

          <nav>
            <ul>
              <li><Link to="/">HOME</Link></li>
              <li><Link to="/blog">BLOG</Link></li>
              <li><Link to="/shop">SHOP</Link></li>
              <li><Link to="/gallery">GALLERY</Link></li>
              <li><Link to="/carx">CARX</Link></li>
            </ul>
          </nav>

          <div className="generalicon">
            <div className="basket">
              <Link to="/addtocard">
                <SlBasket />
              </Link>
              <span className="cart-count">{cartCount}</span>
            </div>

            <Link to="/wishlist">
              <GoHeart />
            </Link>

            {userData ? (
              <div className="user-panel">
                <div>
                   <p className="username">{userData.username || userData.name || "İstifadəçi"}</p>
                <p className="balances">{userData.money || 0} $</p>
                </div>               
                <button className="logout-btn" onClick={handleLogout}>Logout</button>
              </div>
            ) : (
              <Link to="/login">
                <IoPersonOutline />
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
