import React, { useState } from 'react';
import './gallery.css';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const images = [
    "https://ld-wp73.template-help.com/woocommerce/prod_16812/v4/wp-content/uploads/2020/02/03.png",
    "https://ld-wp73.template-help.com/woocommerce/prod_16812/v4/wp-content/uploads/2020/02/img01.jpg",
    "https://ld-wp73.template-help.com/woocommerce/prod_16812/v4/wp-content/uploads/2020/02/service01.jpg",
    "https://ld-wp73.template-help.com/woocommerce/prod_16812/v4/wp-content/uploads/2020/02/04.png",
    "https://ld-wp73.template-help.com/woocommerce/prod_16812/v4/wp-content/uploads/2020/02/05.jpg",
    "https://ld-wp73.template-help.com/woocommerce/prod_16812/v4/wp-content/uploads/2020/02/02.png"
  ];

  return (
    <>
      <div className="gallerybox">
        {images.map((src, i) => (
          <div key={i} className="gallery-item">
            <img
              src={src}
              alt={`gallery-${i}`}
              onClick={() => setSelectedImage(src)}
            />
          </div>
        ))}
      </div>

      {selectedImage && (
        <div className="lightbox" onClick={() => setSelectedImage(null)}>
          <div className="lightbox-content">
            <img src={selectedImage} alt="selected" />
          </div>
        </div>
      )}
    </>
  );
};

export default Gallery;
