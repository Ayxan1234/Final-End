'use client'
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import './shop.css'
import { getApi } from '../../GlobalRedux/Features/ProductSlice/ProductSlice'
import { Card } from 'react-bootstrap'

const Shop = () => {
  const dispatch = useDispatch();
  const { Data } = useSelector((state) => state.product);
  const [active, setActive] = useState("France");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("");

  useEffect(() => {
    dispatch(getApi());
  }, [dispatch]);

  // Filter by country
  let filteredData = Data.filter(item => item.additional_information.country === active);

  // Filter by search
  if (searchTerm.trim() !== "") {
    filteredData = filteredData.filter(item =>
      item.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }

  // Sorting logic
  if (sortOrder === "price-asc") {
    filteredData = filteredData.sort((a, b) => a.next_price - b.next_price);
  } else if (sortOrder === "price-desc") {
    filteredData = filteredData.sort((a, b) => b.next_price - a.next_price);
  } else if (sortOrder === "name-asc") {
    filteredData = filteredData.sort((a, b) => a.title.localeCompare(b.title));
  } else if (sortOrder === "name-desc") {
    filteredData = filteredData.sort((a, b) => b.title.localeCompare(a.title));
  }

  return (
    <>
      {/* Country Filter */}
      <div className="cardname">
        <h2 onClick={() => setActive("France")} className={active === "France" ? "active" : ""}>France Makeup</h2>
        <h3 onClick={() => setActive("United States")} className={active === "United States" ? "active" : ""}>USA Makeup</h3>
        <h4 onClick={() => setActive("Italy")} className={active === "Italy" ? "active" : ""}>Italy Makeup</h4>
      </div>

      {/* Search & Sort */}
      <div className="shop-controls">
        <input 
          type="text" 
          placeholder="Məhsul axtar..." 
          value={searchTerm} 
          onChange={(e) => setSearchTerm(e.target.value) } 
        />
        <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
          <option value="">Sıralama növü seç</option>
          <option value="price-asc"> Ucuzdan Bahaya</option>
          <option value="price-desc"> Bahadan Ucuza</option>
          <option value="name-asc"> A-dan Z-yə</option>
          <option value="name-desc"> Z-dən A-ya</option>
        </select>
      </div>

      {/* Product Cards */}
      <div className="cardboxx">
        {filteredData.length > 0 ? (
          filteredData.map(item => (
            <Card key={item.id} className="product-card">
              <div className="card-image">
                <Card.Img variant="top" src={item.image} />
                {item.prev_price > item.next_price && (
                  <div className="sale-badge">
                    -{Math.round((item.prev_price - item.next_price) / item.prev_price * 100)}%
                  </div>
                )}
              </div>
              <Card.Body>
                <Card.Title>{item.title}</Card.Title>
                <Card.Text>
                  <span className="prev-price">$ {item.prev_price}</span>
                  <span className="next-price">$ {item.next_price}</span>
                </Card.Text>
              </Card.Body>
            </Card>
          ))
        ) : (
          <p className="no-products-message">
            {searchTerm ? "Axtardığınız məhsul tapılmadı!" : "Bu ölkəyə aid məhsul tapılmadı."}
          </p>
        )}
      </div>
    </>
  )
}

export default Shop;
