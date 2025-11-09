'use client';
import React, { useEffect, useMemo, useState } from 'react';
import './addcard.css';
import { useDispatch, useSelector } from 'react-redux';
import { getApi } from '../../GlobalRedux/Features/ProductSlice/ProductSlice';
import { clearCard, removeProductFromCard } from '../../GlobalRedux/Features/Addtocard/AddtocardSlice';

const Addcard = () => {
  const dispatch = useDispatch();
  const { Data = [] } = useSelector((state) => state.product);
  const cardState = useSelector(
    (state) =>
      state.addCard || {
        productIds: JSON.parse(localStorage.getItem('Card') || '[]'),
      }
  );
  const productIds = cardState.productIds || [];

  const [quantities, setQuantities] = useState(() => {
    const saved = localStorage.getItem('cartQuantities');
    return saved ? JSON.parse(saved) : {};
  });

  const [promo, setPromo] = useState('');
  const [discount, setDiscount] = useState(0);

  useEffect(() => {
    if (!Data || Data.length === 0) dispatch(getApi());
  }, [dispatch, Data]);

  const cardData = useMemo(() => {
    if (!Data || Data.length === 0) return [];
    return Data.filter((item) => productIds.includes(item.id));
  }, [Data, productIds]);

  const handleQuantityChange = (id, change) => {
    setQuantities((prev) => {
      const newQty = Math.max((prev[id] || 1) + change, 1);
      const updated = { ...prev, [id]: newQty };
      localStorage.setItem('cartQuantities', JSON.stringify(updated));
      return updated;
    });
  };

  const handleRemove = (id) => {
    const updatedQuantities = { ...quantities };
    delete updatedQuantities[id];
    localStorage.setItem('cartQuantities', JSON.stringify(updatedQuantities));
    setQuantities(updatedQuantities);
    dispatch(removeProductFromCard(id));
  };

  const handleClear = () => {
    if (confirm('Səbəti tam təmizləmək istədiyinizə əminsiniz?')) {
      setQuantities({});
      localStorage.removeItem('cartQuantities');
      dispatch(clearCard());
      setDiscount(0);
      setPromo('');
    }
  };

  const total = useMemo(() => {
    return cardData.reduce((sum, item) => {
      const count = quantities[item.id] || 1;
      const price = parseFloat(item.next_price) || 0;
      return sum + count * price;
    }, 0);
  }, [cardData, quantities]);

  const handleApplyPromo = () => {
    const code = promo.trim().toUpperCase();

    let discountValue = 0;
    switch (code) {
      case 'BEAUTY10':
        discountValue = 10;
        break;
      case 'BEAUTY20':
        discountValue = 20;
        break;
      case 'VIP30':
        discountValue = 30;
        break;
      case 'GOLD40':
        discountValue = 40;
        break;
      case 'DIAMOND50':
        discountValue = 50;
        break;
      case 'MASTER60':
        discountValue = 60;
        break;
      default:
        alert('❌ Keçərsiz promo kod!');
        setDiscount(0);
        return;
    }

    setDiscount(discountValue);
    alert(`✅ Endirim tətbiq olundu: ${discountValue}%`);
  };

  const discountedTotal = total - (total * discount) / 100;

  const handleCheckout = async () => {
    const storedUser = localStorage.getItem('user');
    if (!storedUser) {
      alert('⚠️ İstifadəçi ID tapılmadı!');
      return;
    }

    const userId = storedUser.replace(/"/g, '').trim();

    try {
      const res = await fetch(`https://678536e71ec630ca33a7b680.mockapi.io/product/${userId}`);
      if (!res.ok) throw new Error('İstifadəçi tapılmadı!');
      const user = await res.json();

      const cleanMoney = user.money?.toString().replace(/[^\d.,-]/g, '').replace(',', '.').trim();
      const currentMoney = parseFloat(cleanMoney);

      if (isNaN(currentMoney)) {
        alert(`⚠️ Balans düzgün oxunmadı: ${user.money}`);
        return;
      }

      const totalCost = parseFloat(discountedTotal.toFixed(2));
      console.log('💰 Balans:', currentMoney, '| 🛒 Alış-veriş:', totalCost);

      if (currentMoney + 0.009 < totalCost) {
        alert(`❌ Balans kifayət etmir! Mövcud: $${currentMoney}, alış: $${totalCost}`);
        return;
      }

      const newMoney = (currentMoney - totalCost).toFixed(2).toString();
      console.log('📉 Yeni balans:', newMoney);

      const update = await fetch(`https://678536e71ec630ca33a7b680.mockapi.io/product/${userId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...user,
          money: newMoney,
        }),
      });

      if (!update.ok) {
        const errText = await update.text();
        console.error('⚠️ PUT xəta:', errText);
        throw new Error('Balans yenilənmədi!');
      }

      const updatedUser = { ...user, money: newMoney };
      localStorage.setItem('userData', JSON.stringify(updatedUser));

      setQuantities({});
      localStorage.removeItem('cartQuantities');
      dispatch(clearCard());
      setDiscount(0);
      setPromo('');

      alert(`✅ Ödəniş tamamlandı! Yeni balans: $${newMoney}`);
      window.location.reload();
    } catch (err) {
      console.error('⚠️ Ödəniş zamanı xəta:', err);
      alert('⚠️ Ödəniş zamanı xəta baş verdi!');
    }
  };

  return (
    <div className="cart-container">
      <div className="cart-wrapper">
        <h1 className="cart-title">🛍️ Səbətiniz</h1>

        {cardData.length === 0 ? (
          <div className="empty">
            <p>Səbətiniz boşdur</p>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cardData.map((item) => (
                <div key={item.id} className="cart-card">
                  <img src={item.image} alt={item.title} className="cart-image" />
                  <div className="cart-info">
                    <h3>{item.title}</h3>
                    <p className="cat">{item.categories}</p>
                    <div className="prices">
                      <span className="old">${item.prev_price}</span>
                      <span className="new">${item.next_price}</span>
                    </div>
                    <div className="qty">
                      <button onClick={() => handleQuantityChange(item.id, -1)}>-</button>
                      <span>{quantities[item.id] || 1}</span>
                      <button onClick={() => handleQuantityChange(item.id, 1)}>+</button>
                    </div>
                  </div>
                  <button className="remove-btn" onClick={() => handleRemove(item.id)}>✖</button>
                </div>
              ))}
            </div>

            <div className="summary">
              <h2>Ümumi məlumat</h2>
              <p>Ümumi məbləğ: <b>${total.toFixed(2)}</b></p>
              {discount > 0 && (
                <p className="discount">
                  Endirim: {discount}% → Yeni məbləğ: <b>${discountedTotal.toFixed(2)}</b>
                </p>
              )}

              <div className="promo">
                <input
                  type="text"
                  placeholder="Promo kod (məs: BEAUTY10)"
                  value={promo}
                  onChange={(e) => setPromo(e.target.value)}
                />
                <button onClick={handleApplyPromo}>Tətbiq et</button>
              </div>

              <div className="summary-buttons">
                <button className="clear-btn" onClick={handleClear}>🧹 Səbəti Təmizlə</button>
                <button className="pay-btn" onClick={handleCheckout}>💳 Ödəniş et</button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Addcard;
