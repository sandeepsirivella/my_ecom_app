import React from 'react';

function ProductCard({ product }) {
  return (
    <div style={{ border: '1px solid #ccc', padding: '1rem', margin: '1rem' }}>
      <h3>{product.name}</h3>
      <img src={product.image} alt={product.name} style={{ width: '200px' }} />
      <p>{product.description}</p>
      <p><strong>₹{product.price}</strong></p>
      <p>Stock: {product.stock}</p>
      <button>Add to Cart</button>
    </div>
  );
}

export default ProductCard;

