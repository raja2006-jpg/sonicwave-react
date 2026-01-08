import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/contact";
import Checkout from "./pages/checkout";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import OrderSuccess from "./pages/Ordersuccess";


const PrivateRoute = ({ children }) =>
  localStorage.getItem("loggedIn") ? children : <Navigate to="/login" />;

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/order-success" element={<OrderSuccess />} />


        <Route path="/" element={<PrivateRoute><Home /></PrivateRoute>} />
        <Route path="/about" element={<PrivateRoute><About /></PrivateRoute>} />
        <Route path="/contact" element={<PrivateRoute><Contact /></PrivateRoute>} />
        <Route path="/checkout" element={<PrivateRoute><Checkout /></PrivateRoute>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
