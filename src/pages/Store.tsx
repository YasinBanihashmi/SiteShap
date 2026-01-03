import { useState } from "react";
import { ShoppingCart, Heart, Star } from "lucide-react";
import { Button } from "../components/ui/button";

export function Store() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [cart, setCart] = useState<number[]>([]);

  const products = [
    {
      id: 1,
      name: "Classic White T-Shirt",
      price: 29.99,
      image:
        "https://images.unsplash.com/photo-1696086152513-c74dc1d4b135?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbG90aGluZyUyMHRzaGlydHxlbnwxfHx8fDE3NjczODM5NzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      category: "women",
      rating: 4.5,
    },
    {
      id: 2,
      name: "Elegant Summer Dress",
      price: 89.99,
      image:
        "https://images.unsplash.com/photo-1721990336298-90832e791b5a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21lbiUyMGRyZXNzJTIwZmFzaGlvbnxlbnwxfHx8fDE3NjczNDI4MzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      category: "women",
      rating: 5,
    },
    {
      id: 3,
      name: "Classic Denim Jeans",
      price: 79.99,
      image:
        "https://images.unsplash.com/photo-1602585198422-d795fa9bfd6f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqZWFucyUyMGRlbmltJTIwZmFzaGlvbnxlbnwxfHx8fDE3NjczODM5Nzh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      category: "men",
      rating: 4,
    },
    {
      id: 4,
      name: "Cozy Knit Sweater",
      price: 69.99,
      image:
        "https://images.unsplash.com/photo-1633008004535-b255bab275cc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzd2VhdGVyJTIwY2xvdGhpbmd8ZW58MXx8fHwxNzY3MzMxMTE1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      category: "women",
      rating: 4.5,
    },
    {
      id: 5,
      name: "Formal Blazer",
      price: 149.99,
      image:
        "https://images.unsplash.com/photo-1682752024470-f9925c1ba39c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGF6ZXIlMjBqYWNrZXQlMjBmb3JtYWx8ZW58MXx8fHwxNzY3MzAzMjkzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      category: "men",
      rating: 5,
    },
    {
      id: 6,
      name: "Designer Handbag",
      price: 199.99,
      image:
        "https://images.unsplash.com/photo-1630534592550-bc740a0c5704?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kYmFnJTIwcHVyc2UlMjBmYXNoaW9ufGVufDF8fHx8MTc2NzI5NDU4OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      category: "accessories",
      rating: 4.5,
    },
    {
      id: 7,
      name: "Casual Outfit Set",
      price: 119.99,
      image:
        "https://images.unsplash.com/photo-1735553817396-510cfe7066e6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwb3V0Zml0JTIwd29tZW58ZW58MXx8fHwxNzY3MzgzOTMwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      category: "women",
      rating: 4,
    },
    {
      id: 8,
      name: "Men's Style Combo",
      price: 139.99,
      image:
        "https://images.unsplash.com/photo-1552252059-9d77e4059ad1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwb3V0Zml0JTIwbWVufGVufDF8fHx8MTc2NzM4MzkzMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      category: "men",
      rating: 4.5,
    },
  ];

  const categories = [
    { id: "all", label: "All Products" },
    { id: "women", label: "Women" },
    { id: "men", label: "Men" },
    { id: "accessories", label: "Accessories" },
  ];

  const filteredProducts =
    selectedCategory === "all"
      ? products
      : products.filter((product) => product.category === selectedCategory);

  const addToCart = (productId: number) => {
    setCart([...cart, productId]);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-red-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl text-white mb-4">Our Store</h1>
          <p className="text-xl text-red-100">
            Discover our curated collection of fashion essentials
          </p>
        </div>
      </section>

      {/* Store Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-2 rounded-full transition-colors ${
                  selectedCategory === category.id
                    ? "bg-red-600 text-white"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>

          {/* Cart Counter */}
          {cart.length > 0 && (
            <div className="mb-8 text-center">
              <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-4 py-2 rounded-full">
                <ShoppingCart className="h-5 w-5" />
                <span>{cart.length} item(s) in cart</span>
              </div>
            </div>
          )}

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-lg overflow-hidden shadow-sm border border-gray-200 hover:shadow-lg transition-shadow"
              >
                <div className="relative group">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-80 object-cover"
                  />
                  <button className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-md hover:bg-red-50 transition-colors">
                    <Heart className="h-5 w-5 text-gray-600" />
                  </button>
                </div>
                <div className="p-4">
                  <h3 className="mb-2">{product.name}</h3>
                  <div className="flex items-center mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < Math.floor(product.rating)
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                    <span className="text-sm text-gray-600 ml-2">
                      ({product.rating})
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xl text-gray-900">
                      ${product.price}
                    </span>
                    <Button
                      size="sm"
                      onClick={() => addToCart(product.id)}
                      className="bg-red-600 hover:bg-red-700"
                    >
                      <ShoppingCart className="h-4 w-4 mr-1" />
                      Add
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Promotion Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="mb-4">Special Offer</h2>
          <p className="text-gray-600 mb-8">
            Get 20% off on your first purchase! Use code: WELCOME20
          </p>
          <Button size="lg" className="bg-red-600 hover:bg-red-700">
            Shop Now
          </Button>
        </div>
      </section>
    </div>
  );
}
