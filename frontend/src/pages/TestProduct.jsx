import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../utils/api';

const TestProduct = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        console.log('Fetching product ID:', id);
        const response = await api.get(`/products/${id}`);
        console.log('Product data:', response.data);
        setProduct(response.data);
        setLoading(false);
      } catch (err) {
        console.error('Error:', err);
        setError(err.message);
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">
      <p className="text-2xl">Loading...</p>
    </div>;
  }

  if (error) {
    return <div className="min-h-screen flex items-center justify-center">
      <p className="text-2xl text-red-600">Error: {error}</p>
    </div>;
  }

  if (!product) {
    return <div className="min-h-screen flex items-center justify-center">
      <p className="text-2xl">Product not found</p>
    </div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-md p-8">
          <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
          <img 
            src={product.image_url} 
            alt={product.name}
            className="w-full h-96 object-cover rounded-lg mb-6"
          />
          <p className="text-3xl font-bold text-primary-600 mb-4">
            ${product.price}
          </p>
          <p className="text-gray-700 mb-4">{product.description}</p>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="font-semibold">Category:</p>
              <p>{product.category}</p>
            </div>
            <div>
              <p className="font-semibold">Brand:</p>
              <p>{product.brand}</p>
            </div>
            <div>
              <p className="font-semibold">Stock:</p>
              <p>{product.stock}</p>
            </div>
            <div>
              <p className="font-semibold">Rating:</p>
              <p>{product.rating} ⭐ ({product.numReviews} reviews)</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestProduct;
