import { useState } from "react";
import { Button } from "../components/ui/button";
import { User, Mail, Lock, ShoppingBag, Heart, MapPin } from "lucide-react";

export function MyAccount() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isRegister, setIsRegister] = useState(false);
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [registerData, setRegisterData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock login
    setIsLoggedIn(true);
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (registerData.password !== registerData.confirmPassword) {
      alert("Passwords don't match!");
      return;
    }
    // Mock registration
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setLoginData({ email: "", password: "" });
    setRegisterData({ name: "", email: "", password: "", confirmPassword: "" });
  };

  if (isLoggedIn) {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <section className="bg-red-600 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-5xl text-white mb-4">My Account</h1>
            <p className="text-xl text-red-100">
              Welcome back! Manage your profile and orders
            </p>
          </div>
        </section>

        {/* Account Dashboard */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Sidebar */}
              <div className="bg-white p-6 rounded-lg border border-gray-200 h-fit">
                <div className="text-center mb-6">
                  <div className="w-24 h-24 bg-red-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <User className="h-12 w-12 text-red-600" />
                  </div>
                  <h3 className="mb-1">John Doe</h3>
                  <p className="text-gray-600">john.doe@example.com</p>
                </div>
                <nav className="space-y-2">
                  <button className="w-full text-left px-4 py-3 bg-red-50 text-red-600 rounded-lg">
                    Dashboard
                  </button>
                  <button className="w-full text-left px-4 py-3 hover:bg-gray-50 rounded-lg transition-colors">
                    Orders
                  </button>
                  <button className="w-full text-left px-4 py-3 hover:bg-gray-50 rounded-lg transition-colors">
                    Wishlist
                  </button>
                  <button className="w-full text-left px-4 py-3 hover:bg-gray-50 rounded-lg transition-colors">
                    Addresses
                  </button>
                  <button className="w-full text-left px-4 py-3 hover:bg-gray-50 rounded-lg transition-colors">
                    Settings
                  </button>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    Logout
                  </button>
                </nav>
              </div>

              {/* Main Content */}
              <div className="lg:col-span-2 space-y-8">
                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-white p-6 rounded-lg border border-gray-200">
                    <div className="flex items-center justify-between mb-2">
                      <h3>Orders</h3>
                      <ShoppingBag className="h-6 w-6 text-red-600" />
                    </div>
                    <p className="text-3xl text-gray-900">12</p>
                  </div>
                  <div className="bg-white p-6 rounded-lg border border-gray-200">
                    <div className="flex items-center justify-between mb-2">
                      <h3>Wishlist</h3>
                      <Heart className="h-6 w-6 text-red-600" />
                    </div>
                    <p className="text-3xl text-gray-900">8</p>
                  </div>
                  <div className="bg-white p-6 rounded-lg border border-gray-200">
                    <div className="flex items-center justify-between mb-2">
                      <h3>Addresses</h3>
                      <MapPin className="h-6 w-6 text-red-600" />
                    </div>
                    <p className="text-3xl text-gray-900">2</p>
                  </div>
                </div>

                {/* Recent Orders */}
                <div className="bg-white p-6 rounded-lg border border-gray-200">
                  <h2 className="mb-6">Recent Orders</h2>
                  <div className="space-y-4">
                    {[
                      {
                        id: "ORD-001",
                        date: "Jan 1, 2026",
                        total: "$159.98",
                        status: "Delivered",
                      },
                      {
                        id: "ORD-002",
                        date: "Dec 28, 2025",
                        total: "$89.99",
                        status: "In Transit",
                      },
                      {
                        id: "ORD-003",
                        date: "Dec 20, 2025",
                        total: "$249.97",
                        status: "Delivered",
                      },
                    ].map((order) => (
                      <div
                        key={order.id}
                        className="flex items-center justify-between p-4 border border-gray-200 rounded-lg"
                      >
                        <div>
                          <p className="text-gray-900">{order.id}</p>
                          <p className="text-sm text-gray-600">{order.date}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-gray-900">{order.total}</p>
                          <p
                            className={`text-sm ${
                              order.status === "Delivered"
                                ? "text-green-600"
                                : "text-blue-600"
                            }`}
                          >
                            {order.status}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Button
                    variant="outline"
                    className="w-full mt-6 border-red-600 text-red-600 hover:bg-red-50"
                  >
                    View All Orders
                  </Button>
                </div>

                {/* Wishlist Preview */}
                <div className="bg-white p-6 rounded-lg border border-gray-200">
                  <h2 className="mb-6">Wishlist</h2>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[1, 2, 3, 4].map((item) => (
                      <div
                        key={item}
                        className="aspect-square bg-gray-200 rounded-lg"
                      ></div>
                    ))}
                  </div>
                  <Button
                    variant="outline"
                    className="w-full mt-6 border-red-600 text-red-600 hover:bg-red-50"
                  >
                    View All Items
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-red-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl text-white mb-4">
            {isRegister ? "Create Account" : "Login"}
          </h1>
          <p className="text-xl text-red-100">
            {isRegister
              ? "Join us and start shopping"
              : "Welcome back! Please login to your account"}
          </p>
        </div>
      </section>

      {/* Auth Forms */}
      <section className="py-16">
        <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white p-8 rounded-lg border border-gray-200">
            {!isRegister ? (
              // Login Form
              <form onSubmit={handleLogin} className="space-y-6">
                <div>
                  <label htmlFor="login-email" className="block mb-2">
                    Email
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="email"
                      id="login-email"
                      value={loginData.email}
                      onChange={(e) =>
                        setLoginData({ ...loginData, email: e.target.value })
                      }
                      required
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="login-password" className="block mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="password"
                      id="login-password"
                      value={loginData.password}
                      onChange={(e) =>
                        setLoginData({ ...loginData, password: e.target.value })
                      }
                      required
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
                      placeholder="••••••••"
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="mr-2 h-4 w-4 text-red-600"
                    />
                    <span className="text-sm">Remember me</span>
                  </label>
                  <a href="#" className="text-sm text-red-600 hover:underline">
                    Forgot Password?
                  </a>
                </div>
                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-red-600 hover:bg-red-700"
                >
                  Login
                </Button>
                <p className="text-center text-gray-600">
                  Don't have an account?{" "}
                  <button
                    type="button"
                    onClick={() => setIsRegister(true)}
                    className="text-red-600 hover:underline"
                  >
                    Register here
                  </button>
                </p>
              </form>
            ) : (
              // Register Form
              <form onSubmit={handleRegister} className="space-y-6">
                <div>
                  <label htmlFor="register-name" className="block mb-2">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="text"
                      id="register-name"
                      value={registerData.name}
                      onChange={(e) =>
                        setRegisterData({
                          ...registerData,
                          name: e.target.value,
                        })
                      }
                      required
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
                      placeholder="John Doe"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="register-email" className="block mb-2">
                    Email
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="email"
                      id="register-email"
                      value={registerData.email}
                      onChange={(e) =>
                        setRegisterData({
                          ...registerData,
                          email: e.target.value,
                        })
                      }
                      required
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="register-password" className="block mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="password"
                      id="register-password"
                      value={registerData.password}
                      onChange={(e) =>
                        setRegisterData({
                          ...registerData,
                          password: e.target.value,
                        })
                      }
                      required
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
                      placeholder="••••••••"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="register-confirm-password"
                    className="block mb-2"
                  >
                    Confirm Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="password"
                      id="register-confirm-password"
                      value={registerData.confirmPassword}
                      onChange={(e) =>
                        setRegisterData({
                          ...registerData,
                          confirmPassword: e.target.value,
                        })
                      }
                      required
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
                      placeholder="••••••••"
                    />
                  </div>
                </div>
                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-red-600 hover:bg-red-700"
                >
                  Create Account
                </Button>
                <p className="text-center text-gray-600">
                  Already have an account?{" "}
                  <button
                    type="button"
                    onClick={() => setIsRegister(false)}
                    className="text-red-600 hover:underline"
                  >
                    Login here
                  </button>
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
