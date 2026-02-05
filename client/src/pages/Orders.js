import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./orders.css";

function Orders() {
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) navigate("/");

    axios
      .get("http://localhost:5000/api/orders", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => setOrders(res.data));
  }, []);

  return (
    <div className="orders-page">
      <h2>My Orders</h2>

      {orders.map((o) => (
        <div className="order-card" key={o._id}>
          <p><b>Total:</b> ₹{o.totalPrice}</p>
          <p><b>Items:</b> {o.items.length}</p>
          <p><b>Date:</b> {new Date(o.createdAt).toLocaleString()}</p>
        </div>
      ))}

      {orders.length === 0 && <p>No orders yet.</p>}
    </div>
  );
}

export default Orders;
