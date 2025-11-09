'use client';
import { useParams, useNavigate } from "react-router-dom";
import './detail.css';
import { getApi } from "../../GlobalRedux/Features/ProductSlice/ProductSlice";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FaStar } from "react-icons/fa";

const DetailPage = () => {
  const { id } = useParams(); 
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { Data } = useSelector((state) => state.product);

  const [showRating, setShowRating] = useState(false);
  const [selectedRating, setSelectedRating] = useState(0);
  const [isSending, setIsSending] = useState(false);
  const [comment, setComment] = useState("");
  const [isCommentSending, setIsCommentSending] = useState(false);
  const [comments, setComments] = useState([]);
  const [charLimit] = useState(3000);

  const fetchComments = async () => {
    try {
      const res = await fetch(`https://678536e71ec630ca33a7b680.mockapi.io/person/${id}`);
      const data = await res.json();
      setComments(data.comments || []);
    } catch (err) {
      console.error("Şərhlər alınmadı:", err);
    }
  };

  useEffect(() => {
    dispatch(getApi());
    fetchComments();
  }, [dispatch, id]);

  const product = Data.find((item) => item.id == id);

  if (!product) {
    return (
      <div className="not-found">
        <h3>Məhsul tapılmadı</h3>
        <button onClick={() => navigate("/")}>Geri</button>
      </div>
    );
  }

  const sendRatingToApi = async (ratingValue) => {
    try {
      setIsSending(true);
      const storedUser = localStorage.getItem("user");
      if (!storedUser) {
        alert("⚠️ İstifadəçi ID tapılmadı!");
        return;
      }

      const userId = storedUser.replace(/"/g, "").trim();

      const res = await fetch(`https://678536e71ec630ca33a7b680.mockapi.io/product/${userId}`);
      if (!res.ok) throw new Error("İstifadəçi tapılmadı!");
      const user = await res.json();

      const updatedRatings = {
        ...(user.rating || {}),
        [id]: ratingValue.toString(),
      };

      await fetch(`https://678536e71ec630ca33a7b680.mockapi.io/product/${userId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...user, rating: updatedRatings }),
      });

      const allUsersRes = await fetch(`https://678536e71ec630ca33a7b680.mockapi.io/product`);
      const allUsers = await allUsersRes.json();

      const allRatings = allUsers
        .map(u => u.rating?.[id])
        .filter(r => r !== undefined)
        .map(Number);

      const avgRating =
        allRatings.length > 0
          ? (allRatings.reduce((a, b) => a + b, 0) / allRatings.length).toFixed(1)
          : ratingValue;

      await fetch(`https://678536e71ec630ca33a7b680.mockapi.io/person/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rating: avgRating }),
      });

      alert(`✅ ${product.title} üçün ${ratingValue}⭐ verildi. Orta: ${avgRating}⭐`);
    } catch (err) {
      console.error("⚠️ Rating göndərilərkən xəta:", err);
      alert("⚠️ Rating göndərilərkən problem baş verdi!");
    } finally {
      setIsSending(false);
    }
  };

  const sendCommentToApi = async () => {
    if (comment.trim().length === 0) {
      alert("⚠️ Şərh boş ola bilməz!");
      return;
    }

    if (comment.length > charLimit) {
      alert(`⚠️ Şərh ${charLimit} simvoldan çox ola bilməz!`);
      return;
    }

    try {
      setIsCommentSending(true);
      const storedUser = localStorage.getItem("user");
      if (!storedUser) {
        alert("⚠️ İstifadəçi ID tapılmadı!");
        return;
      }

      const userId = storedUser.replace(/"/g, "").trim();

      const res = await fetch(`https://678536e71ec630ca33a7b680.mockapi.io/product/${userId}`);
      if (!res.ok) throw new Error("İstifadəçi tapılmadı!");
      const user = await res.json();

      const newComment = {
        userId,
        username: user.username || "Anonim", 
        text: comment.trim(),
        date: new Date().toLocaleString(),
      };

      const productRes = await fetch(`https://678536e71ec630ca33a7b680.mockapi.io/person/${id}`);
      const productData = await productRes.json();

      const updatedComments = [...(productData.comments || []), newComment];

      await fetch(`https://678536e71ec630ca33a7b680.mockapi.io/person/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...productData, comments: updatedComments }),
      });

      setComment("");
      fetchComments();
      alert("✅ Şərh uğurla göndərildi!");
    } catch (err) {
      console.error("⚠️ Şərh göndərilərkən xəta:", err);
      alert("⚠️ Şərh göndərilərkən problem baş verdi!");
    } finally {
      setIsCommentSending(false);
    }
  };

  const handleRatingClick = (num) => {
    setSelectedRating(num);
    sendRatingToApi(num);
  };

  return (
    <div className="detail-container">
      <button className="back-btn" onClick={() => navigate(-1)}>← Geri</button>

      <div className="product-detail">
        <div className="image-section">
          <img src={product.image} alt={product.title} className="main-img" />
          {product.additionalImages && (
            <div className="thumb-images">
              {product.additionalImages.map((img, idx) => (
                <img key={idx} src={img} alt={`${product.title}-${idx}`} />
              ))}    
            </div>
          )}
        </div>

        <div className="info-section">
          <h2 className="product-title">{product.title}</h2>
          <p className="product-category">Kategoriya: {product.category}</p>

          <div className="price-section">
            <span className="prev-price">${product.prev_price}</span>
            <span className="next-price">${product.next_price}</span>
          </div>

          <div className="rating-stock">
            <span className="rating">
              {[...Array(5)].map((_, i) => (
                <FaStar
                  key={i}
                  color={i < product.rating ? "#FFC107" : "#E0E0E0"}
                />
              ))}
            </span>
          </div>

          <p className="product-description">{product.description}</p>

          <button
            className="comment-btn"
            onClick={() => setShowRating(!showRating)}
          >
            {showRating ? "Bağla ✖" : "Reytinq və Şərh ✎"}
          </button>

          {showRating && (
            <div className="rating-section">
              <h4>Bu məhsulu qiymətləndir:</h4>
              <div className="stars">
                {[1, 2, 3, 4, 5].map((num) => (
                  <FaStar
                    key={num}
                    size={30}
                    color={num <= selectedRating ? "#FFC107" : "#E0E0E0"}
                    style={{ cursor: "pointer", transition: "0.2s" }}
                    onClick={() => handleRatingClick(num)}
                  />
                ))}
              </div>
              {selectedRating > 0 && (
                <p className="rating-text">
                  Siz {selectedRating} ⭐ qiymət verdiniz.
                </p>
              )}
              {isSending && <p className="loading">Göndərilir...</p>}

              <div className="comment-section">
                <h4>Şərh yaz:</h4>
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  maxLength={charLimit}
                  placeholder="Şərhinizi bura yazın..."
                ></textarea>
                <p className="char-count">
                  {comment.length}/{charLimit}
                </p>
                <button
                  onClick={sendCommentToApi}
                  disabled={isCommentSending}
                  className="send-comment-btn"
                >
                  {isCommentSending ? "Göndərilir..." : "Göndər"}
                </button>
              </div>

              <div className="comments-list">
                <h4>Şərhlər:</h4>
                {comments.length > 0 ? (
                  comments.map((c, i) => (
                    <div key={i} className="comment-item">
                      <p>{c.text}</p>
                      <small>
                        👤 {c.username || c.userId} — 🕒 {c.date}
                      </small>
                    </div>
                  ))
                ) : (
                  <p>Hələ şərh yoxdur.</p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DetailPage;
