import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { Home } from "./pages/Home";
import { AboutUs } from "./pages/AboutUs";
import { Gallery } from "./pages/Gallery";
import { Blog } from "./pages/Blog";
import { Store } from "./pages/Store";
import { ContactUs } from "./pages/ContactUs";
import { MyAccount } from "./pages/MyAccount";

export default function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/store" element={<Store />} />
            <Route path="/contact" element={<ContactUs />} />
            <Route path="/account" element={<MyAccount />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
