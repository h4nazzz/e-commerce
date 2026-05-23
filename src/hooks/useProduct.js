import { useState, useEffect } from 'react';
import axios from 'axios';

const useProducts = ({ search, category }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const res = await axios.get('/api/products', {
          params: { search, category }
        });
        setProducts(res.data);
        setError(null);
      } catch (err) {
        setError(err.response?.data?.message || err.message || 'Error fetching products');
      } finally {
        setLoading(false);
      }
    };

    // Debounce search input to avoid spamming the backend
    const timeoutId = setTimeout(() => {
      fetchProducts();
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [search, category]);

  return { products, loading, error };
};

export default useProducts;
