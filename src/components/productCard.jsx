import { useNavigate } from 'react-router-dom';

const ProductCard = ({ product }) => {
    const navigate = useNavigate();

    return (
    <div onClick={() => navigate(`/products/${product._id}`)}
         style={{ cursor: 'pointer', border: '1px solid #ddd', borderRadius: 8, padding: 16 }}>
      <img src={product.imageUrl} alt={product.name}
           style={{ width: '100%', height: 200, objectFit: 'cover', borderRadius: 4 }} />
      <h3>{product.name}</h3>
      <p>{product.category}</p>
      <strong>${product.price}</strong>
    </div>
  );
};

export default ProductCard;