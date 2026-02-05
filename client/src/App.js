import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Food from "./pages/Food";
import Orders from "./pages/Orders";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/food" element={<Food />} />
        <Route path="/orders" element={<Orders />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
