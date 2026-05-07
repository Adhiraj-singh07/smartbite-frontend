import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import Restaurants from "./pages/Restaurants";
import RestaurantMenu from "./pages/RestaurantMenu";
import Cart from "./pages/Cart";
import Payments from "./pages/Payments";
import AuthPage from "./pages/AuthPage";
import Account from "./pages/Account";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(() =>
    Boolean(localStorage.getItem("currentUser"))
  );

  // Load cart from localStorage initially
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // Sync cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (item) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((i) => i.id === item.id);
      if (existingItem) {
        return prevItems.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      } else {
        return [...prevItems, { ...item, name: item.item, quantity: 1 }];
      }
    });
  };

  const increaseQuantity = (id) => {
    setCartItems((prevItems) =>
      prevItems.map((i) =>
        i.id === id ? { ...i, quantity: i.quantity + 1 } : i
      )
    );
  };

  const decreaseQuantity = (id) => {
    setCartItems((prevItems) =>
      prevItems
        .map((i) =>
          i.id === id ? { ...i, quantity: i.quantity - 1 } : i
        )
        .filter((i) => i.quantity > 0)
    );
  };

  const handleLogin = (mobile, password) => {
    const users = JSON.parse(localStorage.getItem("smartbite_users") || "[]");
    const existingUser = users.find(
      (user) => user.mobile === mobile && user.password === password
    );

    if (!existingUser) {
      return { success: false, message: "Invalid mobile number or password." };
    }

    localStorage.setItem("currentUser", JSON.stringify(existingUser));
    setIsAuthenticated(true);
    return { success: true };
  };

  const handleSignup = (formData) => {
    const { name, mobile, password, confirmPassword } = formData;

    if (mobile.length !== 10) {
      return { success: false, message: "Mobile number must be 10 digits." };
    }

    if (password.length < 6) {
      return { success: false, message: "Password must be at least 6 characters." };
    }

    if (password !== confirmPassword) {
      return { success: false, message: "Passwords do not match." };
    }

    const users = JSON.parse(localStorage.getItem("smartbite_users") || "[]");
    const alreadyExists = users.some((user) => user.mobile === mobile);

    if (alreadyExists) {
      return { success: false, message: "An account with this mobile already exists." };
    }

    const newUser = { name: name.trim(), mobile, password };
    localStorage.setItem("smartbite_users", JSON.stringify([...users, newUser]));
    return { success: true };
  };

  return (
    <Router>
      {isAuthenticated && <Header cartItems={cartItems} />}

      <Routes>
        <Route
          path="/auth"
          element={
            isAuthenticated ? (
              <Navigate to="/" replace />
            ) : (
              <AuthPage onLogin={handleLogin} onSignup={handleSignup} />
            )
          }
        />
        <Route
          path="/"
          element={isAuthenticated ? <Home /> : <Navigate to="/auth" replace />}
        />
        <Route
          path="/restaurants"
          element={
            isAuthenticated ? (
              <Restaurants addToCart={addToCart} />
            ) : (
              <Navigate to="/auth" replace />
            )
          }
        />
        <Route
          path="/restaurant/:id"
          element={
            isAuthenticated ? (
              <RestaurantMenu
                addToCart={addToCart}
                cartItems={cartItems}
                increaseQuantity={increaseQuantity}
                decreaseQuantity={decreaseQuantity}
              />
            ) : (
              <Navigate to="/auth" replace />
            )
          }
        />
        <Route
          path="/cart"
          element={
            isAuthenticated ? (
              <Cart
                cartItems={cartItems}
                increaseQuantity={increaseQuantity}
                decreaseQuantity={decreaseQuantity}
              />
            ) : (
              <Navigate to="/auth" replace />
            )
          }
        />
        <Route
          path="/payments"
          element={isAuthenticated ? <Payments /> : <Navigate to="/auth" replace />}
        />
        <Route
          path="/account"
          element={isAuthenticated ? <Account /> : <Navigate to="/auth" replace />}
        />
        <Route path="*" element={<Navigate to={isAuthenticated ? "/" : "/auth"} replace />} />
      </Routes>
    </Router>
  );
}

export default App;
