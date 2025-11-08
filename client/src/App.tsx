import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/header";
import IntroPage from "./pages/intro";
import HomePage from "./pages/homePage";
import About from "./pages/about";
import Checkout from "./pages/checkoutPage";
import OrderPlacedPage from "./pages/orderPlaced";

function App() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
        <Routes>
          <Route path="/" element={<IntroPage />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/about" element={<About />} />

          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order-placed" element={<OrderPlacedPage />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
