import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addItem } from "../redux/cartSlice";
import "../styles/ProductCart.css";

const WISHLIST_STORAGE_KEY = "netmart_wishlist";

const readWishlist = () => {
    try {
        const stored = localStorage.getItem(WISHLIST_STORAGE_KEY);
        const parsed = stored ? JSON.parse(stored) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
};

const writeWishlist = (list) => {
    try {
        localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(list));
    } catch {
        // Ignore storage quota errors
    }
};

const flyThumbnailToCart = (imgElement, imageSrc) => {
    if (!imgElement || !imageSrc) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    const cartTargets = [
        document.querySelector(".navbar__mobile-cart"),
        document.querySelector(".navbar__cart-link"),
    ];
    const cartTarget = cartTargets.find((el) => {
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return rect.width > 0 && rect.height > 0;
    });

    if (!cartTarget) return;

    const imgRect = imgElement.getBoundingClientRect();
    const cartRect = cartTarget.getBoundingClientRect();

    const clone = document.createElement("img");
    clone.src = imageSrc;
    clone.alt = "";
    clone.className = "product-fly-thumb";
    const startSize = Math.min(imgRect.width, imgRect.height, 84);
    clone.style.width = `${startSize}px`;
    clone.style.height = `${startSize}px`;
    clone.style.left = `${imgRect.left + (imgRect.width - startSize) / 2}px`;
    clone.style.top = `${imgRect.top + (imgRect.height - startSize) / 2}px`;
    clone.style.opacity = "1";
    clone.style.transform = "scale(1)";

    document.body.appendChild(clone);

    const deltaX = cartRect.left + cartRect.width / 2 - (imgRect.left + imgRect.width / 2);
    const deltaY = cartRect.top + cartRect.height / 2 - (imgRect.top + imgRect.height / 2);

    requestAnimationFrame(() => {
        clone.style.transition = "transform 0.65s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.65s ease";
        clone.style.transform = `translate(${deltaX}px, ${deltaY}px) scale(0.22)`;
        clone.style.opacity = "0.15";
    });

    setTimeout(() => {
        clone.remove();
    }, 700);
};

const ProductCart = ({ product, onAddToCart, onNotify, style }) => {
    const dispatch = useDispatch();
    const imgRef = useRef(null);
    const timersRef = useRef([]);

    const [imgError, setImgError] = useState(false);
    const [imgPulse, setImgPulse] = useState(false);
    const [cartState, setCartState] = useState("idle"); // idle | adding | added
    const [isWishlisted, setIsWishlisted] = useState(() => {
        const pid = product?._id || product?.id;
        return pid ? readWishlist().includes(pid) : false;
    });

    useEffect(() => {
        const timers = timersRef.current;
        return () => {
            timers.forEach((t) => clearTimeout(t));
        };
    }, []);

    if (!product) {
        return null;
    }

    const {
        _id,
        id,
        name,
        price,
        originalPrice,
        mrp,
        category,
        imageUrl,
        rating = 0,
        numReviews = 0,
        countInStock = 0,
    } = product;

    const productId = _id || id;
    const numericPrice = Number(price || 0);
    const rawOriginal = Number(originalPrice || mrp || 0);
    const hasDiscount = rawOriginal > numericPrice && numericPrice > 0;
    const discountPercent = hasDiscount
        ? Math.round(((rawOriginal - numericPrice) / rawOriginal) * 100)
        : 0;

    const formattedPrice = numericPrice.toLocaleString("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
    });
    const formattedOriginalPrice = hasDiscount
        ? rawOriginal.toLocaleString("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0,
        })
        : "";

    const isInStock = countInStock > 0;

    const handleToggleWishlist = (event) => {
        event.preventDefault();
        event.stopPropagation();
        if (!productId) return;

        const current = readWishlist();
        const exists = current.includes(productId);
        const updated = exists
            ? current.filter((itemId) => itemId !== productId)
            : [...current, productId];

        writeWishlist(updated);
        setIsWishlisted(!exists);
    };

    const handleAddToCart = () => {
        if (!isInStock || cartState !== "idle") return;

        setCartState("adding");
        setImgPulse(true);

        if (!imgError && imageUrl) {
            flyThumbnailToCart(imgRef.current, imageUrl);
        }

        const addTimer = setTimeout(() => {
            const payload = {
                id: productId,
                _id: productId,
                name,
                price: numericPrice,
                imageUrl,
                category,
                countInStock,
            };

            dispatch(addItem(payload));
            if (onAddToCart) {
                onAddToCart(product);
            }
            if (onNotify) {
                onNotify("Product added to cart successfully!");
            }

            setCartState("added");
            setImgPulse(false);

            const resetTimer = setTimeout(() => {
                setCartState("idle");
            }, 1700);
            timersRef.current.push(resetTimer);
        }, 320);

        timersRef.current.push(addTimer);
    };

    const renderButtonContent = () => {
        if (!isInStock) {
            return "Unavailable";
        }
        if (cartState === "adding") {
            return (
                <>
                    <span className="product-cart__spinner" aria-hidden="true" />
                    <span>Adding...</span>
                </>
            );
        }
        if (cartState === "added") {
            return (
                <>
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                    >
                        <path d="M20 6 9 17l-5-5" />
                    </svg>
                    <span>Added</span>
                </>
            );
        }
        return (
            <>
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                >
                    <circle cx="9" cy="21" r="1" />
                    <circle cx="20" cy="21" r="1" />
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                </svg>
                <span>Add to Cart</span>
            </>
        );
    };

    const buttonClasses = `product-cart__add ${cartState === "adding" ? "product-cart__add--adding" : ""
        } ${cartState === "added" ? "product-cart__add--added" : ""}`;

    return (
        <article className="product-cart" style={style}>
            {/* CIRCULAR-SQUARE IMAGE CONTAINER */}
            <div className="product-cart__media">
                {hasDiscount && (
                    <span className="product-cart__discount">-{discountPercent}%</span>
                )}

                <button
                    type="button"
                    className={`product-cart__wishlist ${isWishlisted ? "product-cart__wishlist--active" : ""
                        }`}
                    onClick={handleToggleWishlist}
                    aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
                    aria-pressed={isWishlisted}
                >
                    <svg
                        viewBox="0 0 24 24"
                        fill={isWishlisted ? "currentColor" : "none"}
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                    >
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>
                </button>

                <Link
                    to={productId ? `/product/${productId}` : "#"}
                    className="product-cart__image-link"
                    aria-label={`View ${name || "product"} details`}
                >
                    {imgError || !imageUrl ? (
                        <div className="product-cart__image-fallback">
                            {name || "NetMart Product"}
                        </div>
                    ) : (
                        <img
                            ref={imgRef}
                            src={imageUrl}
                            alt={name || "Product"}
                            className={`product-cart__image ${imgPulse ? "product-cart__image--pulse" : ""
                                }`}
                            loading="lazy"
                            onError={() => setImgError(true)}
                        />
                    )}
                </Link>

                {/* DESKTOP HOVER ADD TO CART */}
                <div
                    className={`product-cart__add-overlay ${cartState !== "idle" ? "product-cart__add-overlay--visible" : ""
                        }`}
                >
                    <button
                        type="button"
                        className={buttonClasses}
                        onClick={handleAddToCart}
                        disabled={!isInStock || cartState !== "idle"}
                    >
                        {renderButtonContent()}
                    </button>
                </div>
            </div>

            {/* CONTENT */}
            <div className="product-cart__content">
                <div className="product-cart__meta">
                    <span className="product-cart__category">
                        {category || "Featured"}
                    </span>

                    {rating > 0 && (
                        <span
                            className="product-cart__rating"
                            aria-label={`Rating ${rating} out of 5`}
                        >
                            <span className="product-cart__star" aria-hidden="true">★</span>
                            <span>{Number(rating).toFixed(1)}</span>
                            <span className="product-cart__reviews">({numReviews})</span>
                        </span>
                    )}
                </div>

                <h3 className="product-cart__name">
                    <Link to={productId ? `/product/${productId}` : "#"}>
                        {name || "Untitled product"}
                    </Link>
                </h3>

                <div className="product-cart__footer">
                    <div className="product-cart__prices">
                        <strong className="product-cart__price">{formattedPrice}</strong>
                        {hasDiscount && (
                            <span className="product-cart__original-price">
                                {formattedOriginalPrice}
                            </span>
                        )}
                    </div>

                    <span
                        className={`product-cart__stock ${isInStock ? "product-cart__stock--available" : ""
                            }`}
                    >
                        {isInStock ? "In stock" : "Out of stock"}
                    </span>
                </div>

                {/* MOBILE ALWAYS-ACCESSIBLE ADD TO CART */}
                <button
                    type="button"
                    className={`${buttonClasses} product-cart__add--mobile`}
                    onClick={handleAddToCart}
                    disabled={!isInStock || cartState !== "idle"}
                >
                    {renderButtonContent()}
                </button>
            </div>
        </article>
    );
};

export default ProductCart;
