import React from "react";

const UserStats = ({ totalUsers, activeUsers }) => {
  return (
    <div>
      <h2>Utilisateurs</h2>
      <p>Total: {totalUsers}</p>
      <p>Actifs: {activeUsers}</p>
    </div>
  );
};

export default UserStats;
