import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import HomePage from "./Components/Home";
import MenuPage from "./Components/Menu";
import LoginPage from "./Components/LoginPage";
import RegistrationPage from "./Components/RegistrationPage";
import ProtectedRoute from "./Components/ProtectedRoute";
import IteamsDeatils from './Components/IteamsDeatils';
import CartPage from './Components/Cart'
import Chatbot from './Components/Chatbot';
import AdminOrders from "./Components/AdminOrders";
import AdminLogin from "./Components/AdminLogin";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>

        {/* Public Routes */}
        <Route path="/login"    element={<LoginPage />} />
        <Route path="/register" element={<RegistrationPage />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        {/* Protected Routes */}
        <Route path="/" element={
          <ProtectedRoute>
            <HomePage />
          </ProtectedRoute>
        } />

        <Route path="/menu" element={
          <ProtectedRoute>
            <MenuPage />
          </ProtectedRoute>
        } />
        <Route path="/item-details/:id" element={<IteamsDeatils />} />
        <Route path="/cart" element={
          <ProtectedRoute>
            <CartPage />
          </ProtectedRoute>
        } />
        <Route path="/admin/orders" element={
          <ProtectedRoute>
            <AdminOrders />
          </ProtectedRoute>
        } />
      </Routes>
      <Chatbot/>
    </BrowserRouter>
  );
}

export default App;