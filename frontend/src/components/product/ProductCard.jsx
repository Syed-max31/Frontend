import React from 'react';
import { Link } from 'react-router-dom';
import { FiShoppingCart, FiHeart, FiStar } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../redux/slices/cartSlice';
import toast from 'react-hot-toast';
import { useTheme } from '../../contexts/ThemeContext';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const { darkMode } = useTheme();

  // Debug: Log product data
  React.useEffect(() => {
    console.log('ProductCard rendering product:', product);
  }, [product]);

  const handleAddToCart = async (e) => {
    e.preventDefault();
    try {
      await dispatch(addToCart({ productId: product.id, quantity: 1 })).unwrap();
      toast.success('Added to cart!');
    } catch (error) {
      toast.error(error || 'Failed to add to cart');
    }
  };

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className={`rounded-lg shadow-md overflow-hidden group transition-colors duration-300 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}
    >
      <Link to={`/product/${product.id}`} className="block relative">
        <img
          src={product.image_url || 'https://via.placeholder.com/300'}
          alt={product.name}
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {product.stock === 0 && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <span className="text-white font-bold text-lg">Out of Stock</span>
          </div>
        )}
        {product.isFeatured && (
          <span className="absolute top-2 left-2 bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-medium">
            Featured
          </span>
        )}
      </Link>

      <div className="p-4">
        <Link to={`/product/${product.id}`}>
          <h3 className={`font-semibold text-lg mb-2 transition line-clamp-2 ${darkMode ? 'text-white hover:text-blue-400' : 'text-gray-900 hover:text-primary-600'}`}>
            {product.name}
          </h3>
        </Link>

        {product.category && (
          <p className={`text-sm mb-2 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{product.category}</p>
        )}

        <div className="flex items-center mb-3">
          {[...Array(5)].map((_, i) => (
            <FiStar
              key={i}
              size={16}
              className={i < Math.floor(product.rating || 0) ? 'fill-yellow-400 text-yellow-400' : (darkMode ? 'text-gray-600' : 'text-gray-300')}
            />
          ))}
          <span className={`text-sm ml-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            ({product.numReviews || 0})
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className={`text-2xl font-bold ${darkMode ? 'text-blue-400' : 'text-primary-600'}`}>
            ${parseFloat(product.price).toFixed(2)}
          </span>

          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className={`p-2 rounded-full transition ${
              product.stock === 0
                ? (darkMode ? 'bg-gray-600 cursor-not-allowed' : 'bg-gray-300 cursor-not-allowed')
                : (darkMode ? 'bg-blue-900 hover:bg-blue-800 text-white' : 'bg-primary-600 hover:bg-primary-700 text-white')
            }`}
          >
            <FiShoppingCart size={20} />
          </button>
        </div>

        {product.stock > 0 && product.stock <= 10 && (
          <p className="text-sm text-red-600 mt-2">Only {product.stock} left in stock!</p>
        )}
      </div>
    </motion.div>
  );
};

export default ProductCard;
