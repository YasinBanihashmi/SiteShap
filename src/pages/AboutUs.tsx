import { Users, Target, Award } from "lucide-react";

export function AboutUs() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        className="relative h-96 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('https://images.unsplash.com/photo-1599012307530-d163bd04ecab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbG90aGluZyUyMHN0b3JlJTIwZmFzaGlvbnxlbnwxfHx8fDE3NjczNTAyMjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`,
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-center">
          <h1 className="text-5xl text-white text-center">About Us</h1>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="mb-6">Our Story</h2>
            <p className="text-gray-600 mb-4">
              Founded in 2020, FashionHub began with a simple mission: to make
              high-quality, trendy fashion accessible to everyone. What started
              as a small boutique has grown into a thriving online destination
              for fashion enthusiasts worldwide.
            </p>
            <p className="text-gray-600">
              We believe that fashion is more than just clothing – it's a form
              of self-expression and empowerment. That's why we carefully curate
              our collections to ensure every piece reflects the latest trends
              while maintaining exceptional quality and comfort.
            </p>
          </div>

          {/* Values */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200">
              <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <Users className="h-8 w-8 text-red-600" />
              </div>
              <h3 className="mb-4">Customer First</h3>
              <p className="text-gray-600">
                Your satisfaction is our priority. We're committed to providing
                exceptional service and support at every step.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200">
              <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <Target className="h-8 w-8 text-red-600" />
              </div>
              <h3 className="mb-4">Quality Focus</h3>
              <p className="text-gray-600">
                We source only the finest materials and work with trusted
                manufacturers to ensure lasting quality.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200">
              <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <Award className="h-8 w-8 text-red-600" />
              </div>
              <h3 className="mb-4">Style Excellence</h3>
              <p className="text-gray-600">
                Our team of fashion experts stays ahead of trends to bring you
                the latest styles season after season.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center mb-12">Meet Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Sarah Johnson", role: "Founder & CEO" },
              { name: "Michael Chen", role: "Creative Director" },
              { name: "Emma Williams", role: "Head of Design" },
            ].map((member, index) => (
              <div key={index} className="text-center">
                <div className="w-48 h-48 bg-gray-300 rounded-full mx-auto mb-4"></div>
                <h3 className="mb-2">{member.name}</h3>
                <p className="text-gray-600">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl text-red-600 mb-2">10K+</div>
              <p className="text-gray-600">Happy Customers</p>
            </div>
            <div>
              <div className="text-4xl text-red-600 mb-2">500+</div>
              <p className="text-gray-600">Products</p>
            </div>
            <div>
              <div className="text-4xl text-red-600 mb-2">50+</div>
              <p className="text-gray-600">Countries</p>
            </div>
            <div>
              <div className="text-4xl text-red-600 mb-2">5★</div>
              <p className="text-gray-600">Average Rating</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
