import { Calendar, User } from "lucide-react";
import { Link } from "react-router-dom";

export function Blog() {
  const blogPosts = [
    {
      id: 1,
      title: "10 Must-Have Pieces for Your Spring Wardrobe",
      excerpt:
        "Discover the essential items you need to refresh your wardrobe this spring season.",
      image:
        "https://images.unsplash.com/photo-1516763449302-78450e5a507d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwYmxvZyUyMHN0eWxlfGVufDF8fHx8MTc2NzM2MTE3NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      author: "Sarah Johnson",
      date: "January 2, 2026",
      category: "Style Tips",
    },
    {
      id: 2,
      title: "How to Style Vintage Finds with Modern Pieces",
      excerpt:
        "Learn the art of mixing vintage treasures with contemporary fashion for a unique look.",
      image:
        "https://images.unsplash.com/photo-1735553817396-510cfe7066e6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwb3V0Zml0JTIwd29tZW58ZW58MXx8fHwxNzY3MzgzOTMwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      author: "Emma Williams",
      date: "December 28, 2025",
      category: "Fashion Trends",
    },
    {
      id: 3,
      title: "The Ultimate Guide to Sustainable Fashion",
      excerpt:
        "Make eco-friendly choices without compromising on style with our comprehensive guide.",
      image:
        "https://images.unsplash.com/photo-1646677686164-fc97772c6de5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbG90aGluZyUyMGdhbGxlcnl8ZW58MXx8fHwxNzY3MzgzODUyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      author: "Michael Chen",
      date: "December 25, 2025",
      category: "Sustainability",
    },
    {
      id: 4,
      title: "Accessorizing 101: Elevate Any Outfit",
      excerpt:
        "Master the art of accessorizing with these expert tips and tricks.",
      image:
        "https://images.unsplash.com/photo-1569388330292-79cc1ec67270?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwYWNjZXNzb3JpZXN8ZW58MXx8fHwxNzY3MzU2NTk5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      author: "Sarah Johnson",
      date: "December 20, 2025",
      category: "Style Tips",
    },
    {
      id: 5,
      title: "Men's Fashion: Dressing for Success",
      excerpt:
        "Build a professional wardrobe that takes you from office to evening events.",
      image:
        "https://images.unsplash.com/photo-1552252059-9d77e4059ad1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwb3V0Zml0JTIwbWVufGVufDF8fHx8MTc2NzM4MzkzMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      author: "Michael Chen",
      date: "December 15, 2025",
      category: "Men's Fashion",
    },
    {
      id: 6,
      title: "Color Theory: Finding Your Perfect Palette",
      excerpt:
        "Discover which colors complement your skin tone and how to mix them confidently.",
      image:
        "https://images.unsplash.com/photo-1688828028702-55d50a360f6f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwbW9kZWwlMjByZWR8ZW58MXx8fHwxNzY3MzgzODUyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      author: "Emma Williams",
      date: "December 10, 2025",
      category: "Style Tips",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-red-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl text-white mb-4">Fashion Blog</h1>
          <p className="text-xl text-red-100">
            Style tips, trends, and inspiration for your fashion journey
          </p>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-lg overflow-hidden shadow-sm border border-gray-200 hover:shadow-lg transition-shadow"
              >
                <Link to={`/blog/${post.id}`}>
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-64 object-cover"
                  />
                </Link>
                <div className="p-6">
                  <div className="text-sm text-red-600 mb-2">
                    {post.category}
                  </div>
                  <Link to={`/blog/${post.id}`}>
                    <h3 className="mb-3 hover:text-red-600 transition-colors">
                      {post.title}
                    </h3>
                  </Link>
                  <p className="text-gray-600 mb-4">{post.excerpt}</p>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <User className="h-4 w-4" />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4" />
                      <span>{post.date}</span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="mb-4">Stay Updated</h2>
          <p className="text-gray-600 mb-8">
            Subscribe to our newsletter and never miss a fashion tip or trend
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg border border-gray-300"
            />
            <button className="px-8 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
