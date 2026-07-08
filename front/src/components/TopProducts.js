import React from "react";

const TopProducts = ({ products }) => {
  return (
    <div>
      <h2>Produits les plus vendus</h2>
      <ul>
        {products.map((product, index) => (
          <li key={index}>
            {product.name}: {product.total_sold} vendus
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TopProducts;
