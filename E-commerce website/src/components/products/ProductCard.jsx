import { Heart, ShoppingCart, Star, Sparkles } from "lucide-react";
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";

export default function ProductCard({ product, index = 0 }) {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const saved = isInWishlist(product.id);

  const defaultColor = product.colors?.[0];
  const defaultSize = product.sizes?.[0];

  const basePrice = product.price +
    (product.colorPriceAdjustments?.[defaultColor] || 0) +
    (product.sizePriceAdjustments?.[defaultSize] || 0);

  const finalOriginalPrice = product.originalPrice
    ? product.originalPrice +
      (product.colorPriceAdjustments?.[defaultColor] || 0) +
      (product.sizePriceAdjustments?.[defaultSize] || 0)
    : null;

  const discount = finalOriginalPrice
    ? Math.round(((finalOriginalPrice - basePrice) / finalOriginalPrice) * 100)
    : 0;

  const isNew = product.rating >= 4.7;
  const isSale = discount > 0;

  const defaultProduct = {
    ...product,
    image: product.colorImages?.[defaultColor] || product.image,
    price: basePrice,
    originalPrice: finalOriginalPrice,
    selectedColor: defaultColor,
    selectedSize: defaultSize
  };

  return (
    <article
      className="group relative bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 flex flex-col animate-fadeInUp"
      style={{ animationDelay: `${index * 0.1}s`, animationFillMode: "backwards" }}
    >
      {/* Image Container */}
      <div
        className="relative overflow-hidden aspect-[4/5] bg-gray-100 cursor-pointer"
        onClick={() => navigate(`/product/${product.id}`)}
      >
        <img
          src={defaultProduct.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />

        {/* Gradient Overlay on Hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {isSale && (
            <span className="px-3 py-1 bg-gradient-to-r from-red-500 to-rose-500 text-white text-xs font-bold rounded-full shadow-lg">
              -{discount}%
            </span>
          )}
          {isNew && !isSale && (
            <span className="px-3 py-1 bg-gradient-to-r from-primary-500 to-secondary-500 text-white text-xs font-bold rounded-full shadow-lg flex items-center gap-1">
              <Sparkles size={12} />
              NEW
            </span>
          )}
          {product.badge && !isSale && !isNew && (
            <span className="px-3 py-1 bg-gray-900 text-white text-xs font-bold rounded-full shadow-lg">
              {product.badge}
            </span>
          )}
        </div>

        {/* Quick Actions */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-300">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(product);
            }}
            className={`w-10 h-10 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 ${
              saved
                ? "bg-red-500 text-white"
                : "bg-white text-gray-700 hover:bg-red-500 hover:text-white"
            }`}
            aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
          >
            <Heart size={18} fill={saved ? "currentColor" : "none"} />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              addToCart(defaultProduct);
            }}
            disabled={product.stock === 0}
            className="w-10 h-10 rounded-full bg-primary-500 text-white flex items-center justify-center shadow-lg hover:bg-primary-600 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Add to cart"
          >
            <ShoppingCart size={18} />
          </button>
        </div>

        {/* Quick View Button */}
        <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/product/${product.id}`);
            }}
            className="w-full py-2.5 bg-white/95 backdrop-blur-sm text-center text-sm font-semibold text-gray-900 rounded-xl hover:bg-white transition-colors"
          >
            Quick View
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 lg:p-5 flex flex-col flex-1">
        {/* Category */}
        <span className="text-xs font-semibold text-primary-600 uppercase tracking-wider mb-2">
          {product.category}
        </span>

        {/* Title */}
        <Link
          to={`/product/${product.id}`}
          onClick={(e) => e.stopPropagation()}
          className="block"
        >
          <h3 className="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-primary-600 transition-colors leading-tight">
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={14}
                className={i < Math.floor(product.rating) ? "text-amber-400 fill-amber-400" : "text-gray-200"}
              />
            ))}
          </div>
          <span className="text-sm font-semibold text-gray-900">{product.rating}</span>
          <span className="text-sm text-gray-500">({product.reviewCount})</span>
        </div>

        {/* Color Options - Mini */}
        {product.colors && product.colors.length > 0 && (
          <div className="flex items-center gap-1.5 mb-3">
            {product.colors.slice(0, 4).map((color) => (
              <span
                key={color}
                className="w-4 h-4 rounded-full border-2 border-gray-200 cursor-pointer hover:scale-110 transition-transform"
                style={{ backgroundColor: product.colorSwatches?.[color] || '#ccc' }}
                title={color}
              />
            ))}
            {product.colors.length > 4 && (
              <span className="text-xs text-gray-500">+{product.colors.length - 4}</span>
            )}
          </div>
        )}

        {/* Price */}
        <div className="mt-auto">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xl font-bold text-gray-900">${basePrice}</span>
            {finalOriginalPrice && (
              <span className="text-sm text-gray-400 line-through">${finalOriginalPrice}</span>
            )}
            {isSale && (
              <span className="px-2 py-0.5 bg-red-100 text-red-600 text-xs font-semibold rounded-full">
                Save {Math.round(((finalOriginalPrice - basePrice) / finalOriginalPrice) * 100)}%
              </span>
            )}
          </div>

          {/* Add to Cart Button - Updated */}
          <button
            type="button"
            onClick={() => addToCart(defaultProduct)}
            disabled={product.stock === 0}
            className={`w-full py-3 px-4 rounded-xl font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-2 ${
              product.stock === 0
                ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                : "bg-gradient-to-r from-primary-500 to-secondary-500 text-white shadow-md hover:shadow-lg hover:-translate-y-0.5"
            }`}
          >
            {product.stock === 0 ? (
              "Out of Stock"
            ) : (
              <>
                <ShoppingCart size={18} />
                Add to Cart
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
