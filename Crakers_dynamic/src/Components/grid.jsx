import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import Img from "../assets/a1.jpg";
import Img1 from "../assets/a2.jpg";
import Img2 from "../assets/img3.jpg";
import Img3 from "../assets/a4.jpg"; 
import Img4 from "../assets/a5.jpg";
import Img5 from "../assets/img5.jpg";
import Img6 from "../assets/img6.jpg";
import Img7 from "../assets/img7.jpg";
import Img8 from "../assets/a5.jpg";
import Img9 from "../assets/img9.jpg";

const products = [
  { id: 1, title: "Sparklers", price: 15, originalPrice:80, image: Img },
  { id: 2, title: "Multicolour shots", price:250, originalPrice: 300, image: Img1 },
  { id: 3, title: "Fountain Pots", price: 80, originalPrice: 400, image: Img2 },
  { id: 4, title: "Atom Bomb", price: 100, originalPrice: 124, image: Img3 },
  { id: 5, title: "Whistling Rocket", price: 180, originalPrice: 900, image: Img5 },
  { id: 6, title: "Sky Rocket", price: 60, originalPrice:300, image: Img6 },
  { id: 7, title: "Mini Shower", price: 50, originalPrice: 250, image: Img7 },
  { id: 8, title: "Ground Spinners", price: 60, originalPrice: 400, image: Img8 },
  { id: 9, title: "Bijili", price: 50, originalPrice: 400, image: Img9 },
];

const ProductGrid = () => {
  const navigate = useNavigate();
  const [columns, setColumns] = useState(getColumnCount());

  function getColumnCount() {
    return window.innerWidth < 900 ? 1 : 3;
  }

  useEffect(() => {
    const handleResize = () => {
      setColumns(getColumnCount());
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: `repeat(${columns}, 1fr)`,
    gap: '40px',
    padding: '60px',
    backgroundColor: '#fff',
  };

  const cardStyle = {
    position: 'relative',
    border: '1px solid #eee',
    borderRadius: '8px',
    padding: '12px',
    backgroundColor: '#fff',
    boxShadow: '0 5px 5px rgba(0,0,0,0.05)',
    textAlign: 'center',
  };

  const imageStyle = {
    width: '90%',
    height: '200px',
    objectFit: 'cover',
    marginBottom: '10px',
  };

  const badgeStyle = {
    position: 'absolute',
    top: 0,
    left: 0,
    backgroundColor: 'red',
    color: 'white',
    fontWeight: 'bold',
    padding: '4px 8px',
    clipPath: 'polygon(0 0, 100% 0, 80% 100%, 0% 100%)',
    fontSize: '14px',
  };

  const titleStyle = {
    fontSize: '16px',
    margin: '10px 0',
  };

  const priceStyle = {
    fontSize: '18px',
    marginBottom: '8px',
  };

  const originalPriceStyle = {
    textDecoration: 'line-through',
    color: '#888',
    fontSize: '14px',
    marginLeft: '6px',
  };

  const buttonStyle = {
    backgroundColor: '#e53935',
    color: 'white',
    border: 'none',
    padding: '10px 18px',
    borderRadius: '20px',
    cursor: 'pointer',
    fontWeight: 'bold',
    width: '100%',
  };

  return (
    <div style={gridStyle}>
      {products.map(product => (
        <div key={product.id} style={cardStyle}>
          <div style={badgeStyle}>80% off</div>
          <img src={product.image} alt={product.title} style={imageStyle} />
          <h3 style={titleStyle}>{product.title}</h3>
          <p style={priceStyle}>
            ₹ {product.price}
            <span style={originalPriceStyle}>₹ {product.originalPrice}</span>
          </p>
          <button onClick={() => navigate('/all')} style={buttonStyle}>
            Buy Now
          </button>
        </div>
      ))}
    </div>
  );
};

export default ProductGrid;
