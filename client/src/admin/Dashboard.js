import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getDashboardStats } from "../services/adminService";
import "./Dashboard.css";

function Dashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProducts: 0,
    totalOrders: 0,
    totalRevenue: 0,
    latestOrders: [],
    latestProducts: [],
  });

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const data = await getDashboardStats();
      setStats(data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="dashboard">

      <h1>Amazon Admin Dashboard</h1>

      <div className="dashboard-cards">

        <div className="card">
          <h2>👥 Users</h2>
          <h1>{stats.totalUsers}</h1>
        </div>

        <div className="card">
          <h2>📦 Products</h2>
          <h1>{stats.totalProducts}</h1>
        </div>

        <div className="card">
          <h2>🛒 Orders</h2>
          <h1>{stats.totalOrders}</h1>
        </div>

        <div className="card">
          <h2>💰 Revenue</h2>
          <h1>₹{stats.totalRevenue}</h1>
        </div>

      </div>

      <div className="dashboard-buttons">

        <Link to="/admin/add-product">
          <button>Add Product</button>
        </Link>

        <Link to="/admin/products">
          <button>Manage Products</button>
        </Link>

        <Link to="/orders">
          <button>Orders</button>
        </Link>

        <Link to="/profile">
          <button>Profile</button>
        </Link>

      </div>

      <div className="dashboard-section">

        <h2>Latest Orders</h2>

        {stats.latestOrders.length === 0 ? (
          <p>No Orders Available</p>
        ) : (
          stats.latestOrders.map((order) => (
            <div className="list-card" key={order._id}>
              <h4>Order ID: {order._id}</h4>
              <p>Total: ₹{order.total}</p>
              <p>Status: {order.status}</p>
            </div>
          ))
        )}

      </div>

      <div className="dashboard-section">

        <h2>Latest Products</h2>

        {stats.latestProducts.length === 0 ? (
          <p>No Products Available</p>
        ) : (
          stats.latestProducts.map((product) => (
            <div className="list-card" key={product._id}>
              <h4>{product.title}</h4>
              <p>₹{product.price}</p>
              <p>{product.category}</p>
            </div>
          ))
        )}

      </div>

    </div>
  );
}

export default Dashboard;
