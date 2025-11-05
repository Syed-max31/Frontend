import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { fetchProducts } from '../redux/slices/productSlice';
import ProductCard from '../components/product/ProductCard';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { FiFilter, FiX } from 'react-icons/fi';
import { useTheme } from '../contexts/ThemeContext';

const Shop = () => {
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();
  const { products, loading, page, pages, total } = useSelector((state) => state.products);
  const { darkMode } = useTheme();

  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    search: searchParams.get('search') || '',
    sort: searchParams.get('sort') || 'newest',
    page: parseInt(searchParams.get('page')) || 1
  });

  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const categories = ['Electronics', 'Sports', 'Accessories', 'Clothing', 'Books'];
  const sortOptions = [
    { value: 'newest', label: 'Newest' },
    { value: 'price_asc', label: 'Price: Low to High' },
    { value: 'price_desc', label: 'Price: High to Low' },
    { value: 'rating', label: 'Highest Rated' }
  ];

  useEffect(() => {
    console.log('Shop: Fetching products with filters:', filters);
    dispatch(fetchProducts(filters))
      .then((result) => {
        console.log('Shop: Products fetched successfully:', result);
      })
      .catch((error) => {
        console.error('Shop: Error fetching products:', error);
      });
  }, [dispatch, filters]);

  // Debug: Log products state
  useEffect(() => {
    console.log('Shop: Current products state:', { products, loading, total, page, pages });
  }, [products, loading, total, page, pages]);

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value, page: 1 };
    setFilters(newFilters);
    
    // Update URL params
    const params = new URLSearchParams();
    Object.keys(newFilters).forEach(k => {
      if (newFilters[k]) params.set(k, newFilters[k]);
    });
    setSearchParams(params);
  };

  const handleClearFilters = () => {
    const newFilters = {
      category: '',
      minPrice: '',
      maxPrice: '',
      search: '',
      sort: 'newest',
      page: 1
    };
    setFilters(newFilters);
    setSearchParams({});
  };

  const handlePageChange = (newPage) => {
    setFilters({ ...filters, page: newPage });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const FilterSection = () => (
    <div className={`p-6 rounded-lg shadow-md transition-colors duration-300 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
      <div className="flex justify-between items-center mb-6">
        <h3 className={`font-bold text-lg ${darkMode ? 'text-white' : 'text-gray-900'}`}>Filters</h3>
        <button
          onClick={handleClearFilters}
          className={`text-sm transition ${darkMode ? 'text-blue-400 hover:text-blue-300' : 'text-primary-600 hover:text-primary-700'}`}
        >
          Clear All
        </button>
      </div>

      {/* Category Filter */}
      <div className="mb-6">
        <h4 className={`font-semibold mb-3 ${darkMode ? 'text-gray-300' : 'text-gray-900'}`}>Category</h4>
        <div className="space-y-2">
          {categories.map((cat) => (
            <label key={cat} className="flex items-center cursor-pointer">
              <input
                type="radio"
                name="category"
                value={cat}
                checked={filters.category === cat}
                onChange={(e) => handleFilterChange('category', e.target.value)}
                className="mr-2"
              />
              <span className={darkMode ? 'text-gray-300' : 'text-gray-900'}>{cat}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Filter */}
      <div className="mb-6">
        <h4 className={`font-semibold mb-3 ${darkMode ? 'text-gray-300' : 'text-gray-900'}`}>Price Range</h4>
        <div className="space-y-3">
          <input
            type="number"
            placeholder="Min Price"
            value={filters.minPrice}
            onChange={(e) => handleFilterChange('minPrice', e.target.value)}
            className={`w-full px-3 py-2 border-2 rounded-lg transition-colors ${darkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300 text-gray-900'}`}
          />
          <input
            type="number"
            placeholder="Max Price"
            value={filters.maxPrice}
            onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
            className={`w-full px-3 py-2 border-2 rounded-lg transition-colors ${darkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300 text-gray-900'}`}
          />
        </div>
      </div>
    </div>
  );

  return (
    <div className={`min-h-screen py-8 transition-colors duration-300 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Debug Panel */}
        <div className="mb-4 bg-yellow-100 border border-yellow-400 text-black p-4 rounded">
          <p><strong>Debug Info:</strong></p>
          <p>Loading: {loading ? 'true' : 'false'}</p>
          <p>Total Products: {total}</p>
          <p>Products Array Length: {products.length}</p>
          <p>Current Page: {page} / {pages}</p>
          <p>API Base: {import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}</p>
        </div>
        
        {/* Header */}
        <div className="mb-8">
          <h1 className={`text-3xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Shop All Products</h1>
          <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>Showing {total} products</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters - Desktop */}
          <div className="hidden lg:block w-64 flex-shrink-0">
            <FilterSection />
          </div>

          {/* Mobile Filter Button */}
          <button
            onClick={() => setShowMobileFilters(true)}
            className={`lg:hidden fixed bottom-6 right-6 text-white p-4 rounded-full shadow-lg z-40 transition-colors ${darkMode ? 'bg-blue-900 hover:bg-blue-800' : 'bg-primary-600 hover:bg-primary-700'}`}
          >
            <FiFilter size={24} />
          </button>

          {/* Mobile Filters Modal */}
          {showMobileFilters && (
            <div className="fixed inset-0 bg-black bg-opacity-50 z-50 lg:hidden">
              <div className={`fixed inset-y-0 right-0 w-80 p-6 overflow-y-auto ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
                <button
                  onClick={() => setShowMobileFilters(false)}
                  className={`absolute top-4 right-4 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}
                >
                  <FiX size={24} />
                </button>
                <FilterSection />
              </div>
            </div>
          )}

          {/* Products Section */}
          <div className="flex-1">
            {/* Sort and Controls */}
            <div className={`p-4 rounded-lg shadow-md mb-6 flex flex-col sm:flex-row justify-between items-center gap-4 transition-colors duration-300 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
              <div className="flex items-center gap-4 w-full sm:w-auto">
                <label className={`font-medium ${darkMode ? 'text-gray-300' : 'text-gray-900'}`}>Sort by:</label>
                <select
                  value={filters.sort}
                  onChange={(e) => handleFilterChange('sort', e.target.value)}
                  className={`px-4 py-2 border-2 rounded-lg flex-1 sm:flex-initial transition-colors ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Products Grid */}
            {loading ? (
              <LoadingSpinner />
            ) : products.length > 0 ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>

                {/* Pagination */}
                {pages > 1 && (
                  <div className="mt-8 flex justify-center gap-2">
                    <button
                      onClick={() => handlePageChange(page - 1)}
                      disabled={page === 1}
                      className={`px-4 py-2 border-2 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors ${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
                    >
                      Previous
                    </button>
                    {[...Array(pages)].map((_, i) => (
                      <button
                        key={i + 1}
                        onClick={() => handlePageChange(i + 1)}
                        className={`px-4 py-2 border-2 rounded-lg transition-colors ${
                          page === i + 1
                            ? (darkMode ? 'bg-blue-900 text-white border-blue-700' : 'bg-primary-600 text-white border-primary-600')
                            : (darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50')
                        }`}
                      >
                        {i + 1}
                      </button>
                    ))}
                    <button
                      onClick={() => handlePageChange(page + 1)}
                      disabled={page === pages}
                      className={`px-4 py-2 border-2 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors ${darkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}
                    >
                      Next
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-12">
                <p className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>No products found</p>
                <button
                  onClick={handleClearFilters}
                  className={`mt-4 font-medium transition ${darkMode ? 'text-blue-400 hover:text-blue-300' : 'text-primary-600 hover:text-primary-700'}`}
                >
                  Clear filters and try again
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;
