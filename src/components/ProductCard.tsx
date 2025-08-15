import React from 'react';
import { ShoppingCart, Heart, Eye } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
  description: string;
}

interface ProductCardProps {
  product: Product;
  onViewDetails: (product: Product) => void;
}

export default function ProductCard({ product, onViewDetails }: ProductCardProps) {
  return (
    <div className="group bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
      <div className="relative overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
        />
        
        {/* Overlay buttons */}
        <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
          <button
            onClick={() => onViewDetails(product)}
            className="bg-white text-gray-800 p-3 rounded-full hover:bg-gray-100 transition-colors duration-200 transform hover:scale-110"
            title="View Details"
          >
            <Eye className="h-5 w-5" />
          </button>
          <button
            className="bg-white text-gray-800 p-3 rounded-full hover:bg-gray-100 transition-colors duration-200 transform hover:scale-110"
            title="Add to Wishlist"
          >
            <Heart className="h-5 w-5" />
          </button>
          <button
            className="bg-rose-600 text-white p-3 rounded-full hover:bg-rose-700 transition-colors duration-200 transform hover:scale-110"
            title="Add to Cart"
          >
            <ShoppingCart className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-2 group-hover:text-rose-600 transition-colors duration-200">
          {product.name}
        </h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {product.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-rose-600">
            ${product.price}
          </span>
          <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded-full capitalize">
            {product.category}
          </span>
        </div>
      </div>
    </div>
  );
}