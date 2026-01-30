import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getSingleProductThunk } from "../../redux/thunks/productThunk";
import { addToCart } from "../../redux/slices/cartSlice";

const ProductDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const { product, loading } = useSelector((state) => state.product);

  useEffect(() => {
    dispatch(getSingleProductThunk(id));
  }, [dispatch, id]);

  if (loading) return <h3 className="text-center mt-5">Loading...</h3>;

  if (!product) return <h3>No Product Found</h3>;

  return (
    <div className="container mt-5">
      <div className="row">
        {/* Image */}
        <div className="col-md-5">
          <img
            src={product.image}
            alt={product.title}
            className="img-fluid rounded shadow"
          />
        </div>

        {/* Info */}
        <div className="col-md-7">
          <h2>{product.title}</h2>
          <p className="text-muted">{product.description}</p>

          <h4 className="text-success">₹ {product.price}</h4>

          <button
            className="btn btn-primary mt-3"
            onClick={() => dispatch(addToCart(product))}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
