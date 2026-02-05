import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./food.css";

function Food() {
  const navigate = useNavigate();
  const [foods, setFoods] = useState([]);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) navigate("/");

    axios.get("http://localhost:5000/api/food").then((res) => {
      setFoods(res.data);
    });
  }, []);

  const addToCart = (food) => {
    const exist = cart.find((x) => x._id === food._id);

    if (exist) {
      setCart(
        cart.map((x) =>
          x._id === food._id ? { ...exist, qty: exist.qty + 1 } : x
        )
      );
    } else {
      setCart([...cart, { ...food, qty: 1 }]);
    }
  };

  const decreaseQty = (food) => {
    const exist = cart.find((x) => x._id === food._id);

    if (exist.qty === 1) {
      setCart(cart.filter((x) => x._id !== food._id));
    } else {
      setCart(
        cart.map((x) =>
          x._id === food._id ? { ...exist, qty: exist.qty - 1 } : x
        )
      );
    }
  };

  const total = cart.reduce((sum, f) => sum + f.price * f.qty, 0);

  const placeOrder = async () => {
    const token = localStorage.getItem("token");

    const items = cart.map((f) => ({
      food: f._id,
      quantity: f.qty,
    }));

    await axios.post(
      "http://localhost:5000/api/orders",
      { items, totalPrice: total },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    alert("Order placed");
    setCart([]);
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <>
      <div className="navbar">
        <h2>Fooodieee</h2>

        <div className="nav-buttons">
          <button onClick={logout}>Logout</button>
          <button onClick={() => navigate("/orders")}>My Orders</button>
        </div>
      </div>

      <div className="container">
        <div className="menu">
          {foods.map((food) => (
            <div className="card" key={food._id}>
              <img src={food.image} alt={food.name} />
              <h4>{food.name}</h4>
              <p>₹{food.price}</p>
              <button onClick={() => addToCart(food)}>Add</button>
            </div>
          ))}
        </div>

        <div className="cart">
          <h3>Cart</h3>

          {cart.map((c) => (
            <div key={c._id} className="cart-item">
              <span>{c.name}</span>

              <div>
                <button onClick={() => decreaseQty(c)}>-</button>
                <span style={{ margin: "0 8px" }}>{c.qty}</span>
                <button onClick={() => addToCart(c)}>+</button>
              </div>

              <span>₹{c.price * c.qty}</span>
            </div>
          ))}

          <h4>Total: ₹{total}</h4>

          {cart.length > 0 && (
            <button className="order-btn" onClick={placeOrder}>
              Place Order
            </button>
          )}
        </div>
      </div>
    </>
  );
}

export default Food;
