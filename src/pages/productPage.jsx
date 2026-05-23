import { useState } from 'react';
import ProductCard from '../components/ProductCard';
import useProducts from '../hooks/useProduct';

const CATEGORIES = ['All', 'Electronics', 'Clothing', 'Books', 'Home'];

const ProductsPage = () => {
  const [search, setSearch]     = useState('');
  const [category, setCategory] = useState('');

  const { products, loading, error } = useProducts({
    search,
    category: category === 'All' ? '' : category,
  });

  if (loading) return <p>Loading...</p>;
  if (error)   return <p>Error: {error}</p>;

  return (
    <div>
      <input
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div>
        {CATEGORIES.map(cat => (
          <button key={cat} onClick={() => setCategory(cat)}
                  style={{ fontWeight: category === cat ? 'bold' : 'normal' }}>
            {cat}
          </button>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
        {products.map(p => <ProductCard key={p._id} product={p} />)}
      </div>
    </div>
  );
};

export default ProductsPage;