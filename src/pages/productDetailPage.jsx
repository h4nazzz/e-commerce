import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import axios from 'axios';

const ProductDetailPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios.get(`/api/products/${id}`).then(res => setProduct(res.data));
  }, [id]);

  if (!product){ return (<p>Loading...</p>);}

  return (
    <div>
      <img src={product.imageUrl} alt={product.name} style={{ width: 400 }} />
      <h1>{product.name}</h1>
      <p>{product.description}</p>
      <strong>${product.price}</strong>
      <p>In stock: {product.stock}</p>
      <button>Add to cart</button>
    </div>
  );
};

export default ProductDetailPage;