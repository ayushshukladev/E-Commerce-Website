
import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";

import { addItem } from "../redux/cartSlice";

import {
    ShoppingCart,
    Truck,
    ShieldCheck,
    RotateCcw,
    Minus,
    Plus,
    CheckCircle,
    Package,
    ArrowLeft,
    Heart,
    Check,
    AlertCircle,
} from "lucide-react";

import "../styles/product.css";

const ProductDetail = () => {
    const { id } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [quantity, setQuantity] = useState(1);
    const [selectedImage, setSelectedImage] = useState("");

    const [notification, setNotification] = useState("");
    const [isWishlisted, setIsWishlisted] = useState(false);
    const [addingToCart, setAddingToCart] = useState(false);

    // =====================================
    // FETCH PRODUCT DETAILS
    // =====================================

    useEffect(() => {
        const controller = new AbortController();

        const fetchProduct = async () => {
            try {
                setLoading(true);
                setError("");
                setProduct(null);
                setQuantity(1);
                setSelectedImage("");

                const response = await fetch(
                    `/api/products/${id}`,
                    { signal: controller.signal }
                );

                if (!response.ok) {
                    throw new Error(
                        response.status === 404
                            ? "Product not found."
                            : "Unable to fetch product details."
                    );
                }

                const data = await response.json();

                const productData =
                    data.product || data.data?.product || data;

                if (
                    !productData ||
                    !(productData._id || productData.id)
                ) {
                    throw new Error("Invalid product information.");
                }

                setProduct(productData);

                const productImages = [
                    ...(Array.isArray(productData.images)
                        ? productData.images
                        : []),
                    productData.imageUrl,
                    productData.image,
                ].filter(
                    (image, index, array) =>
                        typeof image === "string" &&
                        image.trim() !== "" &&
                        array.indexOf(image) === index
                );

                setSelectedImage(productImages[0] || "");

            } catch (err) {
                if (err.name !== "AbortError") {
                    console.error("Product fetch error:", err);
                    setError(
                        err.message || "Something went wrong."
                    );
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        fetchProduct();

        return () => controller.abort();

    }, [id]);

    // =====================================
    // PRODUCT IMAGES
    // =====================================

    const images = product
        ? [
            ...(Array.isArray(product.images)
                ? product.images
                : []),
            product.imageUrl,
            product.image,
        ].filter(
            (image, index, array) =>
                typeof image === "string" &&
                image.trim() !== "" &&
                array.indexOf(image) === index
        )
        : [];

    // =====================================
    // PRODUCT PRICE
    // =====================================

    const price = Number(product?.price) || 0;

    const originalPrice = Number(
        product?.originalPrice || product?.oldPrice || 0
    );

    const discount =
        originalPrice > price && originalPrice > 0
            ? Math.round(
                ((originalPrice - price) / originalPrice) * 100
            )
            : 0;

    // =====================================
    // STOCK MANAGEMENT
    // =====================================

    const stockValue =
        product?.countInStock ?? product?.stock;

    const stock = Math.max(
        0,
        Number(
            stockValue ??
            (product?.inStock === false ? 0 : 10)
        ) || 0
    );

    const isAvailable =
        product?.inStock !== false &&
        stock > 0;

    // =====================================
    // NOTIFICATION
    // =====================================

    const showNotification = (message) => {
        setNotification(message);

        window.setTimeout(() => {
            setNotification("");
        }, 3000);
    };

    // =====================================
    // QUANTITY CONTROLS
    // =====================================

    const increaseQuantity = () => {
        if (quantity < stock) {
            setQuantity((previous) => previous + 1);
        }
    };

    const decreaseQuantity = () => {
        setQuantity((previous) =>
            Math.max(1, previous - 1)
        );
    };

    // =====================================
    // PREPARE CART PRODUCT
    // =====================================

    const getCartProduct = () => {
        return {
            ...product,

            // Use a consistent ID for Redux
            id: String(product._id || product.id),

            // Ensure numeric price
            price,

            // Preserve the selected quantity
            quantity,
        };
    };

    // =====================================
    // ADD TO CART
    // =====================================

    const handleAddToCart = () => {
        if (!isAvailable || addingToCart) return;

        try {
            setAddingToCart(true);

            dispatch(addItem(getCartProduct()));

            showNotification(
                `${quantity} item(s) added to your cart!`
            );

        } catch (err) {
            console.error("Add to cart error:", err);
            showNotification("Unable to add product to cart.");
        } finally {
            setAddingToCart(false);
        }
    };

    // =====================================
    // BUY NOW
    // =====================================

    const handleBuyNow = () => {
        if (!isAvailable) return;

        dispatch(addItem(getCartProduct()));

        navigate("/cart");
    };

    // =====================================
    // WISHLIST
    // =====================================

    const handleWishlist = () => {
        setIsWishlisted((previous) => !previous);

        showNotification(
            isWishlisted
                ? "Removed from wishlist."
                : "Added to wishlist."
        );
    };

    // =====================================
    // LOADING STATE
    // =====================================

    if (loading) {
        return (
            <div className="product-state">
                <div className="product-spinner"></div>

                <h3>Loading product details...</h3>

                <p>
                    Please wait while we fetch your product.
                </p>
            </div>
        );
    }

    // =====================================
    // ERROR STATE
    // =====================================

    if (error || !product) {
        return (
            <div className="product-state">

                <Package size={45} />

                <h2>Product Not Found</h2>

                <p>
                    {error ||
                        "This product is currently unavailable."}
                </p>

                <Link to="/shop" className="product-back-btn">
                    <ArrowLeft size={18} />
                    Back to Shop
                </Link>

            </div>
        );
    }

    // =====================================
    // MAIN PRODUCT DETAIL PAGE
    // =====================================

    return (
        <main className="product-detail-page">

            {/* NOTIFICATION */}

            {notification && (
                <div className="product-notification" role="status">
                    <CheckCircle size={19} />
                    <span>{notification}</span>
                </div>
            )}

            {/* BREADCRUMB */}

            <div className="product-breadcrumb">

                <Link to="/">Home</Link>

                <span>/</span>

                <Link to="/shop">Shop</Link>

                <span>/</span>

                <span>
                    {product.category || "Product"}
                </span>

                <span>/</span>

                <strong>{product.name}</strong>

            </div>

            <section className="product-detail-container">

                {/* =================================
                    LEFT: PRODUCT IMAGE GALLERY
                ================================= */}

                <div className="product-gallery">

                    <div className="product-main-image">

                        {discount > 0 && (
                            <span className="product-discount-badge">
                                {discount}% OFF
                            </span>
                        )}

                        <button
                            className={`product-wishlist ${isWishlisted ? "active" : ""
                                }`}
                            type="button"
                            onClick={handleWishlist}
                            aria-label="Toggle wishlist"
                        >
                            <Heart
                                size={21}
                                fill={
                                    isWishlisted
                                        ? "currentColor"
                                        : "none"
                                }
                            />
                        </button>

                        {selectedImage ? (
                            <img
                                src={selectedImage}
                                alt={product.name}
                                className="main-product-img"
                                onError={() =>
                                    setSelectedImage("")
                                }
                            />
                        ) : (
                            <div className="product-no-image">
                                <Package size={55} />
                                <span>
                                    No image available
                                </span>
                            </div>
                        )}

                    </div>

                    {/* IMAGE THUMBNAILS */}

                    {images.length > 1 && (
                        <div className="product-thumbnails">

                            {images.map((image, index) => (

                                <button
                                    type="button"
                                    key={image + index}
                                    className={`product-thumbnail ${selectedImage === image
                                            ? "active"
                                            : ""
                                        }`}
                                    onClick={() =>
                                        setSelectedImage(image)
                                    }
                                    aria-label={`View product image ${index + 1}`}
                                >
                                    <img
                                        src={image}
                                        alt={`${product.name} ${index + 1}`}
                                    />
                                </button>

                            ))}

                        </div>
                    )}

                </div>

                {/* =================================
                    RIGHT: PRODUCT INFORMATION
                ================================= */}

                <div className="product-information">

                    <span className="product-category">
                        {product.category || "General Category"}
                    </span>

                    <h1>{product.name}</h1>

                    <div className="product-rating">
                        <span className="rating-stars">
                            ★★★★★
                        </span>

                        <span>Product Details</span>
                    </div>

                    {/* DESCRIPTION */}

                    <p className="product-description">
                        {product.description ||
                            "Explore this quality product at NetMart. Check out its features and add it to your cart."}
                    </p>

                    {/* PRICE */}

                    <div className="product-price-section">

                        <span className="current-product-price">
                            ₹{price.toLocaleString("en-IN")}
                        </span>

                        {originalPrice > price && (
                            <>
                                <span className="old-product-price">
                                    ₹{originalPrice.toLocaleString("en-IN")}
                                </span>

                                <span className="product-saving">
                                    Save {discount}%
                                </span>
                            </>
                        )}

                    </div>

                    {/* STOCK STATUS */}

                    <div
                        className={`product-stock ${isAvailable
                                ? "in-stock"
                                : "out-stock"
                            }`}
                    >

                        {isAvailable ? (
                            <>
                                <CheckCircle size={17} />

                                {stock <= 5
                                    ? `Only ${stock} left in stock`
                                    : "In Stock"}
                            </>
                        ) : (
                            <>
                                <AlertCircle size={17} />
                                Currently Unavailable
                            </>
                        )}

                    </div>

                    <div className="product-divider"></div>

                    {/* QUANTITY SELECTOR */}

                    <div className="product-quantity-section">

                        <label>Quantity</label>

                        <div className="quantity-selector">

                            <button
                                type="button"
                                onClick={decreaseQuantity}
                                disabled={quantity <= 1}
                                aria-label="Decrease quantity"
                            >
                                <Minus size={16} />
                            </button>

                            <span>{quantity}</span>

                            <button
                                type="button"
                                onClick={increaseQuantity}
                                disabled={
                                    quantity >= stock ||
                                    !isAvailable
                                }
                                aria-label="Increase quantity"
                            >
                                <Plus size={16} />
                            </button>

                        </div>

                    </div>

                    {/* SELECTED QUANTITY TOTAL */}

                    <div className="product-selected-total">
                        <span>Subtotal</span>

                        <strong>
                            ₹{(price * quantity).toLocaleString("en-IN")}
                        </strong>
                    </div>

                    {/* ACTION BUTTONS */}

                    <div className="product-action-buttons">

                        <button
                            type="button"
                            className="add-cart-btn"
                            onClick={handleAddToCart}
                            disabled={!isAvailable || addingToCart}
                        >
                            <ShoppingCart size={19} />

                            {addingToCart
                                ? "Adding..."
                                : "Add to Cart"}
                        </button>

                        <button
                            type="button"
                            className="buy-now-btn"
                            onClick={handleBuyNow}
                            disabled={!isAvailable}
                        >
                            Buy Now
                        </button>

                    </div>

                    {/* DELIVERY INFORMATION */}

                    <div className="product-service-info">

                        <div className="service-item">

                            <Truck size={22} />

                            <div>
                                <strong>Free Delivery</strong>
                                <span>On eligible orders</span>
                            </div>

                        </div>

                        <div className="service-item">

                            <ShieldCheck size={22} />

                            <div>
                                <strong>Secure Shopping</strong>
                                <span>Safe checkout experience</span>
                            </div>

                        </div>

                        <div className="service-item">

                            <RotateCcw size={22} />

                            <div>
                                <strong>Easy Returns</strong>
                                <span>See return policy for details</span>
                            </div>

                        </div>

                    </div>

                </div>

            </section>

            {/* =================================
                PRODUCT EXTRA INFORMATION
            ================================= */}

            <section className="product-extra-details">

                <div className="product-extra-heading">

                    <h2>Product Information</h2>

                    <p>
                        Everything you need to know about this product.
                    </p>

                </div>

                <div className="product-specifications">

                    <div className="specification-row">
                        <span>Product Name</span>
                        <strong>{product.name}</strong>
                    </div>

                    <div className="specification-row">
                        <span>Category</span>
                        <strong>
                            {product.category || "Not specified"}
                        </strong>
                    </div>

                    <div className="specification-row">
                        <span>Product ID</span>
                        <strong>
                            {product._id || product.id}
                        </strong>
                    </div>

                    <div className="specification-row">
                        <span>Availability</span>
                        <strong>
                            {isAvailable
                                ? "Available"
                                : "Out of Stock"}
                        </strong>
                    </div>

                    <div className="specification-row">
                        <span>Available Stock</span>
                        <strong>{stock}</strong>
                    </div>

                    {product.brand && (
                        <div className="specification-row">
                            <span>Brand</span>
                            <strong>{product.brand}</strong>
                        </div>
                    )}

                </div>

            </section>

        </main>
    );
};

export default ProductDetail;
