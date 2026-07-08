import React from "react";

const RevenueStats = ({ totalRevenue }) => {
  return (
    <div>
      <h2>Revenus</h2>
      <p>Total: {totalRevenue} €</p>
    </div>
  );
};

export default RevenueStats;
