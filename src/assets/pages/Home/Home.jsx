'use client'
import React, { useEffect, useState } from 'react'
import './home.css'
import Onesection from '../../Components/Sections/Onesection/Onesection'
import Twosection from '../../Components/Sections/Twosection/Twosection'
import Foursection from '../../Components/Sections/Foursection/Foursection'
import Fivesection from '../../Components/Sections/Fivesection/Fivesection'
import Sevensection from '../../Components/Sections/Sevensection/Sevensection'
import { Card } from '../../Components/Cart/Card'
import { useDispatch, useSelector } from 'react-redux'
import { getApi } from '../../GlobalRedux/Features/ProductSlice/ProductSlice'

export const Home = () => {
  const dispatch = useDispatch();
  const { Data } = useSelector((state) => state.product);
  const [active, setActive] = useState("France");

  useEffect(() => {
    dispatch(getApi());
  }, [dispatch]);

  const filteredData = Data.filter(item => item.additional_information.country === active);

  return (
    <>
      <Onesection />
      <Twosection />

      <div className="cardname">
        <h2 onClick={() => setActive("France")} className={active === "France" ? "active" : ""}>
          France Makeup
        </h2>
        <h3 onClick={() => setActive("United States")} className={active === "United States" ? "active" : ""}>
          USA Makeup
        </h3>
        <h4 onClick={() => setActive("Italy")} className={active === "Italy" ? "active" : ""}>
          Italy Makeup
        </h4>
      </div>

      <div className="cardboxx">
        {filteredData.length > 0 ? (
          filteredData.map(item => (
            <Card key={item.id} item={item} /> 
          ))
        ) : (
          <p style={{ textAlign: 'center', color: '#888' }}>
            Bu ölkəyə aid məhsul tapılmadı.
          </p>
        )}
      </div>

      <Foursection />
      <Fivesection />
      <Sevensection />
    </>
  )
}
