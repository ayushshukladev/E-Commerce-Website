import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import {
    removeItem as removeCartItem,
    increaseQuantity,
    decreaseQuantity,
} from "../redux/cartSlice";
import "../styles/cart.css";

const Cart = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const cartItems = useSelector((state) => state.cart.cartItems || []);

    const getId = (item) => item.id || item._id;

    const updateQuantity = (item, change) => {
        const id = getId(item);
        if (change > 0) {
            if (item.quantity < (item.countInStock ?? Infinity)) {
                dispatch(increaseQuantity(id));
            }
        } else if (change < 0) {
            if (item.quantity > 1) {
                dispatch(decreaseQuantity(id));
            } else {
                dispatch(removeCartItem(id));
            }
        }
    };

    const removeItem = (id) => {
        dispatch(removeCartItem(id));
    };

    const subtotal = cartItems.reduce(
        (total, item) =>
            total + Number(item.price) * item.quantity,
        0
    );

    const delivery = cartItems.length === 0 || subtotal >= 999
        ? 0
        : 49;

    const total = subtotal + delivery;

    const formatPrice = (price) =>
        `₹${Number(price).toLocaleString("en-IN")}`;

    return (
        <div className="cart-page">

            <div className="cart-header">
                <div>
                    <h1>Shopping Cart</h1>
                    <p>
                        {cartItems.reduce(
                            (sum, item) => sum + item.quantity, 0
                        )} items in your cart
                    </p>
                </div>

                <Link to="/shop" className="continue-shopping">
                    ← Continue Shopping
                </Link>
            </div>

            {cartItems.length === 0 ? (
                <div className="empty-cart">
                    <h2>Your cart is empty!</h2>
                    <p>Add something you love to your cart.</p>
                    <Link to="/shop" className="shop-btn">
                        Start Shopping
                    </Link>
                </div>
            ) : (

                <div className="cart-layout">

                    {/* LEFT: CART PRODUCTS */}

                    <div className="cart-products">

                        <div className="cart-products-heading">
                            <h2>Your Products</h2>
                            <span>{cartItems.length} Products</span>
                        </div>

                        {cartItems.map((item) => (
                            <div
                                className="cart-item"
                                key={getId(item)}
                            >

                                <div className="cart-image">
                                    <img
                                        src={item.imageUrl || item.image}
                                        alt={item.name}
                                    />
                                </div>

                                <div className="cart-item-info">
                                    <h3>{item.name}</h3>

                                    <p className="cart-category">
                                        {item.category}
                                    </p>

                                    <h4>{formatPrice(Number(item.price))}</h4>

                                    <div className="quantity-control">

                                        <button
                                            onClick={() =>
                                                updateQuantity(item, -1)
                                            }
                                            aria-label="Decrease quantity"
                                        >
                                            −
                                        </button>

                                        <span>{item.quantity}</span>

                                        <button
                                            onClick={() =>
                                                updateQuantity(item, 1)
                                            }
                                            disabled={
                                                item.quantity >=
                                                (item.countInStock ?? Infinity)
                                            }
                                            aria-label="Increase quantity"
                                        >
                                            +
                                        </button>

                                    </div>
                                </div>

                                <div className="cart-item-right">

                                    <strong>
                                        {formatPrice(
                                            Number(item.price) *
                                            item.quantity
                                        )}
                                    </strong>

                                    <button
                                        className="remove-btn"
                                        onClick={() =>
                                            removeItem(getId(item))
                                        }
                                    >
                                        Remove
                                    </button>

                                </div>

                            </div>
                        ))}

                    </div>

                    {/* RIGHT: ORDER SUMMARY */}

                    <div className="cart-summary">

                        <h2>Order Summary</h2>

                        <div className="summary-row">
                            <span>Subtotal</span>
                            <span>{formatPrice(subtotal)}</span>
                        </div>

                        <div className="summary-row">
                            <span>Delivery Charges</span>
                            <span>
                                {delivery === 0
                                    ? "FREE"
                                    : formatPrice(delivery)}
                            </span>
                        </div>

                        <div className="free-delivery-note">
                            {subtotal >= 999
                                ? "You have unlocked free delivery!"
                                : `Add ${formatPrice(999 - subtotal)} more for free delivery.`}
                        </div>

                        <div className="summary-divider"></div>

                        <div className="summary-total">
                            <span>Total Amount</span>
                            <strong>{formatPrice(total)}</strong>
                        </div>

                        <button
                            className="checkout-btn"
                            onClick={() => navigate("/checkout")}
                        >
                            Proceed to Checkout →
                        </button>

                        <div className="secure-checkout">
                            🔒 Secure Checkout
                        </div>

                    </div>

                </div>
            )}

        </div>
    );
};

export default Cart;
