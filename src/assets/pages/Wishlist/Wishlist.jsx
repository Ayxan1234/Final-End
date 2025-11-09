'use client'
import { useEffect, useState } from "react";
import "./wishlist.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { IoClose } from "react-icons/io5";
import { SlBasket } from "react-icons/sl";
import { useDispatch, useSelector } from "react-redux";
import { getApi } from "../../GlobalRedux/Features/ProductSlice/ProductSlice";
import { removeProductFromWishlist } from "../../GlobalRedux/Features/wishlist/WishlistSlice";

export const Wishlist = () => {
    const dispatch = useDispatch();
    const { Data } = useSelector((state) => state.product);

    const [wishlist, setWishlist] = useState([]);

    useEffect(() => {
        dispatch(getApi());
    }, [dispatch]);

    useEffect(() => {
        const storedWishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
        setWishlist(storedWishlist);
    }, []);

    const wisData = Data.filter(item => wishlist.includes(item.id));

    const handleRemove = (id) => {
        dispatch(removeProductFromWishlist(id));

        const currentWishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
        const updatedWishlist = currentWishlist.filter(itemId => itemId !== id);
        localStorage.setItem('wishlist', JSON.stringify(updatedWishlist));

        setWishlist(updatedWishlist); 
    };

    return (
        <div className='wishlist-container cardss'>
            {wisData.length > 0 ? (
                wisData.map(item => (
                    <div key={item.id} className="card" style={{ width: "20rem", cursor: "pointer" }}>
                        <img src={item.image} className="card-img-top" alt={item.title} />
                        <div className="close" onClick={() => handleRemove(item.id)}>
                            <IoClose />
                        </div>
                        <div className="card-body">
                            <div className="titlebox">
                                <h4>{item.title}</h4>
                                <div className="price">
                                    <span>${item.prev_price}</span>
                                    <span className='span'>${item.next_price}</span>
                                </div>
                            </div>
                            <p className="card-text">
                                {item.description || "No description available."}
                            </p>
                            <button className='addcard'>
                                <SlBasket /> Add To Cart
                            </button>
                        </div>
                    </div>
                ))
            ) : (
                <p style={{ textAlign: 'center', color: '#888' }}>
                    Wishlist boşdur.
                </p>
            )}
        </div>
    );
};
