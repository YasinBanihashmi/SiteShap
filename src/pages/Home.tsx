import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { ArrowRight, TrendingUp, Truck, Shield } from "lucide-react";

export function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        className="relative h-[600px] bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('https://images.unsplash.com/photo-1735553816746-229df9b3bd37?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwY2xvdGhpbmclMjB3b21lbnxlbnwxfHx8fDE3NjczODM4NTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`,
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="text-white max-w-2xl">
            <h1 className="text-5xl mb-6">Discover Your Style</h1>
            <p className="text-xl mb-8 text-gray-200">
              Explore the latest trends in fashion with our curated collection
              of clothing for men and women.
            </p>
            <Link to="/store">
              <Button size="lg" className="bg-red-600 hover:bg-red-700">
                Shop Now <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-8 w-8 text-red-600" />
              </div>
              <h3 className="mb-2">Latest Trends</h3>
              <p className="text-gray-600">
                Stay ahead with the newest fashion trends
              </p>
            </div>
            <div className="text-center">
              <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="h-8 w-8 text-red-600" />
              </div>
              <h3 className="mb-2">Free Shipping</h3>
              <p className="text-gray-600">
                Free delivery on orders over $100
              </p>
            </div>
            <div className="text-center">
              <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-red-600" />
              </div>
              <h3 className="mb-2">Secure Payment</h3>
              <p className="text-gray-600">
                100% secure payment processing
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center mb-12">Shop By Category</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Link
              to="/store"
              className="relative h-96 bg-cover bg-center rounded-lg overflow-hidden group"
              style={{
                backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)), url('https://images.unsplash.com/photo-1735553816746-229df9b3bd37?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwY2xvdGhpbmclMjB3b21lbnxlbnwxfHx8fDE3NjczODM4NTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`,
              }}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white">
                  <h3 className="text-3xl mb-4">Women's Collection</h3>
                  <Button
                    variant="outline"
                    className="bg-white text-gray-900 hover:bg-gray-100 border-0"
                  >
                    Shop Women
                  </Button>
                </div>
              </div>
            </Link>
            <Link
              to="/store"
              className="relative h-96 bg-cover bg-center rounded-lg overflow-hidden group"
              style={{
                backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)), url('https://images.unsplash.com/photo-1622450180332-3da1126f10a4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwY2xvdGhpbmclMjBtZW58ZW58MXx8fHwxNzY3Mjg0MzU0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`,
              }}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white">
                  <h3 className="text-3xl mb-4">Men's Collection</h3>
                  <Button
                    variant="outline"
                    className="bg-white text-gray-900 hover:bg-gray-100 border-0"
                  >
                    Shop Men
                  </Button>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-red-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="mb-4">Join Our Newsletter</h2>
          <p className="mb-8 text-red-100">
            Get exclusive offers and be the first to know about new collections
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900"
            />
            <Button className="bg-gray-900 hover:bg-gray-800 text-white">
              Subscribe
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
