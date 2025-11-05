import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProductById } from '../redux/slices/productSlice';
import { addToCart } from '../redux/slices/cartSlice';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { FiShoppingCart, FiHeart, FiStar, FiMinus, FiPlus } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { useTheme } from '../contexts/ThemeContext';

const ProductDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { currentProduct: product, loading, error } = useSelector((state) => state.products);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const { darkMode } = useTheme();

  useEffect(() => {
    console.log('ProductDetail mounted. Product ID:', id);
    console.log('Current product state:', product);
    console.log('Loading state:', loading);
    console.log('Error state:', error);
    
    dispatch(fetchProductById(id))
      .then((result) => {
        console.log('Product fetched successfully:', result);
      })
      .catch((error) => {
        console.error('Error fetching product:', error);
      });
  }, [dispatch, id]);

  const handleAddToCart = async () => {
    try {
      await dispatch(addToCart({ productId: product.id, quantity })).unwrap();
      toast.success('Added to cart!');
    } catch (error) {
      toast.error(error || 'Failed to add to cart');
    }
  };

  const incrementQuantity = () => {
    if (quantity < product.stock) {
      setQuantity(quantity + 1);
    }
  };

  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  if (loading) {
    console.log('Rendering loading spinner');
    return <LoadingSpinner fullScreen />;
  }

  if (error) {
    console.log('Rendering error state:', error);
    return (
      <div className={`min-h-screen flex items-center justify-center transition-colors duration-300 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <div className="text-center">
          <p className={`text-xl mb-4 ${darkMode ? 'text-red-400' : 'text-red-600'}`}>Error: {error}</p>
          <a href="/shop" className={`inline-block px-6 py-3 rounded-lg font-semibold transition-colors ${darkMode ? 'bg-blue-900 text-white hover:bg-blue-800' : 'bg-primary-600 text-white hover:bg-primary-700'}`}>Back to Shop</a>
        </div>
      </div>
    );
  }

  if (!product) {
    console.log('No product data available');
    return (
      <div className={`min-h-screen flex items-center justify-center transition-colors duration-300 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <div className="text-center">
          <p className={`text-xl ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Product not found</p>
          <a href="/shop" className={`inline-block mt-4 px-6 py-3 rounded-lg font-semibold transition-colors ${darkMode ? 'bg-blue-900 text-white hover:bg-blue-800' : 'bg-primary-600 text-white hover:bg-primary-700'}`}>Back to Shop</a>
        </div>
      </div>
    );
  }

  console.log('Rendering product:', product);

  const images = product.images && product.images.length > 0 
    ? product.images 
    : [product.image_url || 'https://via.placeholder.com/600'];

  return (
    <div className={`min-h-screen py-8 transition-colors duration-300 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      {/* Debug Panel */}
      <div className="max-w-7xl mx-auto px-4 mb-4">
        <div className="bg-yellow-100 border border-yellow-400 text-black p-4 rounded">
          <p><strong>Debug Info:</strong></p>
          <p>Product ID: {id}</p>
          <p>Loading: {loading ? 'true' : 'false'}</p>
          <p>Error: {error || 'none'}</p>
          <p>Product Name: {product?.name || 'N/A'}</p>
          <p>Product Price: {product?.price || 'N/A'}</p>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`rounded-lg shadow-md p-6 md:p-8 transition-colors duration-300 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Images */}
            <div>
              <div className="mb-4">
                <img
                  src={images[selectedImage] || images[0]}
                  alt={product.name}
                  className="w-full h-96 object-cover rounded-lg"
                />
              </div>
              {images.length > 1 && (
                <div className="grid grid-cols-4 gap-2">
                  {images.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`border-2 rounded-lg overflow-hidden ${
                        selectedImage === index ? 'border-primary-600' : 'border-gray-300'
                      }`}
                    >
                      <img src={img} alt={`${product.name} ${index + 1}`} className="w-full h-20 object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div>
              <h1 className={`text-3xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{product.name}</h1>

              {/* Rating */}
              <div className="flex items-center mb-4">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <FiStar
                      key={i}
                      className={i < Math.floor(product.rating || 0) ? 'fill-yellow-400 text-yellow-400' : (darkMode ? 'text-gray-600' : 'text-gray-300')}
                      size={20}
                    />
                  ))}
                </div>
                <span className={`ml-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  ({product.numReviews || 0}) reviews)
                </span>
              </div>

              {/* Price */}
              <div className="mb-6">
                <span className={`text-4xl font-bold ${darkMode ? 'text-blue-400' : 'text-primary-600'}`}>
                  ${parseFloat(product.price).toFixed(2)}
                </span>
              </div>

              {/* Category & Brand */}
              <div className="mb-6 space-y-2">
                {product.category && (
                  <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                    <span className={`font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Category:</span> {product.category}
                  </p>
                )}
                {product.brand && (
                  <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                    <span className={`font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Brand:</span> {product.brand}
                  </p>
                )}
                <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                  <span className={`font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Availability:</span>{' '}
                  {product.stock > 0 ? (
                    <span className="text-green-600">In Stock ({product.stock} available)</span>
                  ) : (
                    <span className="text-red-600">Out of Stock</span>
                  )}
                </p>
              </div>

              {/* Description */}
              {product.description && (
                <div className="mb-6">
                  <h3 className={`font-semibold text-lg mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Description</h3>
                  <p className={darkMode ? 'text-gray-400' : 'text-gray-700'}>{product.description}</p>
                </div>
              )}

              {/* Quantity Selector */}
              {product.stock > 0 && (
                <div className="mb-6">
                  <label className={`font-semibold block mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-900'}`}>Quantity:</label>
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={decrementQuantity}
                      className={`p-2 border-2 rounded-lg transition-colors ${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-100'}`}
                    >
                      <FiMinus />
                    </button>
                    <span className={`text-xl font-semibold w-12 text-center ${darkMode ? 'text-white' : 'text-gray-900'}`}>{quantity}</span>
                    <button
                      onClick={incrementQuantity}
                      className={`p-2 border-2 rounded-lg transition-colors ${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-100'}`}
                    >
                      <FiPlus />
                    </button>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-4">
                <button
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                  className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-colors ${darkMode ? 'bg-blue-900 text-white hover:bg-blue-800' : 'bg-primary-600 text-white hover:bg-primary-700'}`}
                >
                  <FiShoppingCart /> Add to Cart
                </button>
                <button className={`p-3 border-2 rounded-lg transition-colors ${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-100'}`}>
                  <FiHeart size={24} />
                </button>
              </div>
            </div>
          </div>

          {/* Reviews Section */}
          {product.reviews && product.reviews.length > 0 && (
            <div className="mt-12 border-t pt-8">
              <h2 className="text-2xl font-bold mb-6">Customer Reviews</h2>
              <div className="space-y-6">
                {product.reviews.map((review) => (
                  <div key={review.id} className="border-b pb-6">
                    <div className="flex items-center mb-2">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <FiStar
                            key={i}
                            className={i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
                            size={16}
                          />
                        ))}
                      </div>
                      <span className="ml-3 font-semibold">{review.user?.name}</span>
                    </div>
                    <p className="text-gray-700">{review.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
