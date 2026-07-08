import React from "react";

const CartUsage = ({ usageRate }) => {
  return (
    <div>
      <h2>Taux d’utilisation des paniers</h2>
      <p>{usageRate.toFixed(2)}%</p>
    </div>
  );
};

export default CartUsage;
