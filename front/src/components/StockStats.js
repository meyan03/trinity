import React from "react";

const StockStats = ({ totalStock }) => {
  return (
    <div>
      <h2>Stock total</h2>
      <p>{totalStock} produits disponibles</p>
    </div>
  );
};

export default StockStats;
