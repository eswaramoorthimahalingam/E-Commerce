import { ArrowRight, Gem, Shirt, Sparkles, Sun } from "lucide-react";
import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import CarouselTestimonials from "../components/common/CarouselTestimonials";
import TrustBadges from "../components/common/TrustBadges";
import ProductList from "../components/products/ProductList";
import { products, testimonials } from "../data/products";

const categories = [
  { name: "T-Shirts", icon: Shirt },
  { name: "Shirts", icon: Sun },
  { name: "Collection", icon: Sparkles },
  { name: "New Arrivals", icon: Gem }
];

export default function Home() {
  const featuredProducts = products
    .slice()
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 4);

  const heroRef = useRef(null);
  const statsRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in-up");
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll(".observe-animate");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Hero Section - Professional Modern Design */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-br from-gray-50 via-white to-gray-50">
        {/* Animated Background Decorations */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary-200/30 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float" />
          <div className="absolute top-40 right-20 w-72 h-72 bg-secondary-200/30 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float" style={{ animationDelay: "1s" }} />
          <div className="absolute bottom-20 left-1/3 w-72 h-72 bg-accent-200/20 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float" style={{ animationDelay: "2s" }} />
          <div className="absolute top-1/2 right-1/4 w-48 h-48 bg-primary-300/20 rounded-full mix-blend-multiply filter blur-2xl opacity-40 animate-pulse-glow" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left: Content */}
            <div className="space-y-8 observe-animate">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary-50 to-secondary-50 rounded-full border border-primary-100 animate-fade-in">
                <span className="w-2 h-2 bg-primary-500 rounded-full animate-pulse" />
                <span className="text-sm font-semibold text-primary-600 tracking-wide uppercase">
                  New Season Collection
                </span>
              </div>

              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight">
                <span className="block text-gray-900 animate-fade-in-up">Elevate Your</span>
                <span className="block bg-gradient-to-r from-primary-600 via-secondary-600 to-primary-600 bg-clip-text text-transparent animate-text-reveal">
                  Everyday Style
                </span>
              </h1>

              <p className="text-xl text-gray-600 max-w-xl leading-relaxed animate-fade-in-up animation-delay-200">
                Discover modern essentials crafted for workdays, weekends, and everything in between.
                Sustainable fabrics meet timeless design.
              </p>

              {/* Stats with animation */}
              <div className="grid grid-cols-3 gap-6 pt-4 border-t border-gray-200 observe-animate">
                <div className="text-center">
                  <div className="text-3xl lg:text-4xl font-bold text-gray-900 animate-scale-in">50+</div>
                  <div className="text-sm text-gray-500 mt-1">Essential Styles</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl lg:text-4xl font-bold text-gray-900 animate-scale-in animation-delay-100">4.8</div>
                  <div className="text-sm text-gray-500 mt-1">Customer Rating</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl lg:text-4xl font-bold text-gray-900 animate-scale-in animation-delay-200">30d</div>
                  <div className="text-sm text-gray-500 mt-1">Easy Returns</div>
                </div>
              </div>

              {/* CTA Buttons with hover effects */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4 observe-animate">
                <Link
                  to="/shop"
                  className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-primary-600 to-secondary-600 text-white font-semibold rounded-2xl hover:from-primary-700 hover:to-secondary-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 hover-glow"
                >
                  <span>Shop Collection</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/new-arrivals"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-gray-700 font-semibold rounded-2xl border-2 border-gray-200 hover:border-primary-300 hover:text-primary-600 transition-all duration-300 ripple"
                >
                  <Sparkles className="w-5 h-5" />
                  <span>New Arrivals</span>
                </Link>
              </div>
            </div>

            {/* Right: Image with animations */}
            <div className="relative observe-animate">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl animate-pulse-glow">
                <img
                  src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1200&q=85"
                  alt="Premium quality cotton t-shirt from Marketly collection"
                  className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
                />
                {/* Floating Badge */}
                <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-xl shadow-lg animate-heartbeat">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-sm font-semibold text-gray-900">In Stock</span>
                  </div>
                </div>
              </div>

              {/* Floating Feature Card with bounce */}
              <div className="absolute -bottom-8 -left-8 bg-white rounded-2xl shadow-xl p-6 hidden lg:block animate-bounce-slow">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <Gem className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-gray-900">Premium</div>
                    <div className="text-sm text-gray-500">Quality Guaranteed</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Grid with staggered animation */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 observe-animate">
            <span className="text-primary-600 font-semibold tracking-wide uppercase text-sm">Browse By</span>
            <h2 className="text-4xl font-bold mt-2 mb-4">Shop Categories</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Explore our carefully curated collections designed to elevate your wardrobe
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 stagger-children">
            {categories.map(({ name, icon: Icon }, index) => (
              <Link
                key={name}
                to={`/shop?category=${name}`}
                className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-50 to-white border-2 border-gray-100 p-6 lg:p-8 hover:border-primary-200 hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 tilt-card"
                style={{ animationDelay: `${index * 0.1}s`, animationFillMode: "backwards" }}
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-primary-100/50 rounded-full blur-2xl group-hover:bg-primary-200/50 transition-colors" />
                <div className="relative">
                  <div className="w-14 h-14 lg:w-16 lg:h-16 bg-gradient-to-br from-primary-100 to-secondary-100 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Icon size={28} className="text-primary-600" />
                  </div>
                  <h3 className="text-lg lg:text-xl font-bold text-gray-900">{name}</h3>
                  <p className="text-sm text-gray-500 mt-1 hidden lg:block">
                    {name === "T-Shirts" && "Classic & everyday essentials"}
                    {name === "Shirts" && "Polos & button-downs"}
                    {name === "Collection" && "Premium selections"}
                    {name === "New Arrivals" && "Just landed"}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container section-block observe-animate">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Featured</span>
            <h2>Popular picks</h2>
          </div>
          <Link to="/shop" className="hover:gap-2 transition-all duration-300">View all</Link>
        </div>
        <ProductList products={featuredProducts} />
</section>

      <CarouselTestimonials testimonials={testimonials} />
    </>
  );
}
