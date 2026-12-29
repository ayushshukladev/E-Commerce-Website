import React from "react";
import { Link } from "react-router-dom";
import "../styles/ProductCart.css";

const ProductCart = ({ product, onAddToCart }) => {
    if (!product) {
        return null;
    }

    const {
        _id,
        id,
        name,
        description,
        price,
        imageUrl,
        rating = 0,
        numReviews = 0,
        countInStock = 0,
    } = product;

    const productId = _id || id;
    const formattedPrice = Number(price || 0).toLocaleString("en-IN", {
        style: "currency",
        currency: "INR",
    });
    const isInStock = countInStock > 0;

    const handleAddToCart = () => {
        if (isInStock && onAddToCart) {
            onAddToCart(product);
        }
    };

    return (
        <article className="product-cart">
            <Link
                to={productId ? `/product/${productId}` : "#"}
                className="product-cart__image-link"
                aria-label={`View ${name || "product"} details`}
            >
                <img
                    src={imageUrl || "/placeholder-product.png"}
                    alt={name || "Product"}
                    className="product-cart__image"
                />
            </Link>

            <div className="product-cart__content">
                <h3 className="product-cart__name">
                    <Link to={productId ? `/product/${productId}` : "#"}>
                        {name || "Untitled product"}
                    </Link>
                </h3>

                <p className="product-cart__description">
                    {description || "No description available."}
                </p>

                <div className="product-cart__rating" aria-label={`Rating ${rating} out of 5`}>
                    <span aria-hidden="true">
                        {"★".repeat(Math.round(rating))}
                        {"☆".repeat(5 - Math.round(rating))}
                    </span>
                    <small>({numReviews} reviews)</small>
                </div>

                <div className="product-cart__footer">
                    <div>
                        <strong className="product-cart__price">{formattedPrice}</strong>
                        <span
                            className={`product-cart__stock ${isInStock ? "product-cart__stock--available" : ""
                                }`}
                        >
                            {isInStock ? `${countInStock} in stock` : "Out of stock"}
                        </span>
                    </div>

                    <button
                        type="button"
                        className="product-cart__add"
                        onClick={handleAddToCart}
                        disabled={!isInStock}
                    >
                        {isInStock ? "Add to Cart" : "Unavailable"}
                    </button>
                </div>
            </div>
        </article>
    );
};

export default ProductCart;
