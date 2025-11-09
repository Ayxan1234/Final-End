'use client';
import { useDispatch, useSelector } from "react-redux";
import "./card.css";
import { FaShoppingCart } from "react-icons/fa";
import { GoHeart } from "react-icons/go";
import { addProductToWishlist, removeProductFromWishlist } from "../../GlobalRedux/Features/wishlist/WishlistSlice";
import { addProductToCard } from "../../GlobalRedux/Features/Addtocard/AddtocardSlice";
import { Link } from "react-router-dom";


export const Card = ({ item }) => {
  const dispatch = useDispatch();
  const { productIds: wishlistIds } = useSelector((state) => state.wishlist);
  const { productIds: cardIds } = useSelector((state) => state.addCard);

  const isInWishlist = wishlistIds.includes(item.id);
  const isInCard = cardIds.includes(item.id);

  const handleWishlistClick = () => {
    try {
      const user = localStorage.getItem('user');
      if (user) {
        if (isInWishlist) {
      dispatch(removeProductFromWishlist(item.id));
    } else {
      dispatch(addProductToWishlist(item.id));
    }
      }else {
        alert("Xahis olunur qeydiyyatdan kecesiniz")
      }
      
    } catch (error) {
      
    }
  };


  const handleAddToCart = () => {
    try {
      const user = localStorage.getItem('user');
                if (user) {
                    if (!isInCard) {
      dispatch(addProductToCard(item.id));
    } else {
      alert("Bu məhsul artıq səbətdə var!");
    }
                }else{
                  alert("Xahis olunur qeydiyyatdan kecesiniz")
                }
      
    } catch (error) {
      
    }
    
  };

  return (
    <div className="cards">
      <div className="cardbox">

        <div className="wishlist" onClick={handleWishlistClick}>
          <GoHeart
            size={22}
            color={isInWishlist ? "red" : "gray"}
            style={{ cursor: "pointer" }}
          />
        </div>

       
        <div className="cardimage">
        <Link to={`/detail/${item.id}`}>  <img src={item.image} alt={item.title || ""} /></Link>
        </div>

        <div className="cardtitle">
          <p>{item.categories}</p>
          <span>{item.title}</span>
        </div>

      
        <div className="cardprice">
          <p>${item.prev_price}</p>
          <span>${item.next_price}</span>
        </div>

       
        <div className="addTocard">
          <button onClick={handleAddToCart}>
            <FaShoppingCart /> {isInCard ? "Əlavə Olunub" : "Səbətə Əlavə Et"}
          </button>
        </div>
      </div>
    </div>
  );
};
