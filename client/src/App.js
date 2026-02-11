import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Food from "./pages/Food";
import Orders from "./pages/Orders";
import Register from "./pages/Register";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/food" element={<Food />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
