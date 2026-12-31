
import React, { useEffect, useMemo, useState } from "react";
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import {
    Search,
    SlidersHorizontal,
    ShoppingCart,
    ArrowUpDown,
    PackageOpen,
    X
} from "lucide-react";

import { addItem } from "../redux/cartSlice";
import "../styles/shop.css";

const API_URL = "http://localhost:5000/api/products";

const Shop = () => {
    const dispatch = useDispatch();

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [sortBy, setSortBy] = useState("default");

    // Fetch products from backend
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await fetch(API_URL);

                if (!response.ok) {
                    throw new Error("Unable to fetch products.");
                }

                const data = await response.json();

                // Supports both array and { products: [] } responses
                const productList = Array.isArray(data)
                    ? data
                    : data.products || [];

                setProducts(productList);
            } catch (err) {
                setError(err.message || "Something went wrong.");
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    // Available categories
    const categories = useMemo(() => {
        return [
            "All",
            ...new Set(
                products
                    .map((product) => product.category)
                    .filter(Boolean)
            )
        ];
    }, [products]);

    // Filter and sort products
    const filteredProducts = useMemo(() => {
        let result = products.filter((product) => {
            const productName = product.name || "";

            const matchesSearch = productName
                .toLowerCase()
                .includes(search.toLowerCase());

            const matchesCategory =
                selectedCategory === "All" ||
                product.category === selectedCategory;

            return matchesSearch && matchesCategory;
        });

        if (sortBy === "low-high") {
            result.sort((a, b) => a.price - b.price);
        } else if (sortBy === "high-low") {
            result.sort((a, b) => b.price - a.price);
        } else if (sortBy === "name") {
            result.sort((a, b) =>
                (a.name || "").localeCompare(b.name || "")
            );
        }

        return result;
    }, [products, search, selectedCategory, sortBy]);

    // Add product to cart
    const handleAddToCart = (product) => {
        if (!product.countInStock || product.countInStock <= 0) {
            return;
        }

        dispatch(addItem({
            ...product,
            id: product._id
        }));
    };

    return (
        <main className="shop-page">

            {/* Shop Header */}
            <section className="shop-header">
                <div className="shop-header-content">
                    <span className="shop-label">NETMART COLLECTION</span>

                    <h1>
                        Explore Our <span>Products.</span>
                    </h1>

                    <p>
                        Discover everything you need, all in one place.
                        Shop smarter with NetMart.
                    </p>

                    <div className="shop-breadcrumb">
                        <Link to="/">Home</Link>
                        <span>/</span>
                        <span>Shop</span>
                    </div>
                </div>
            </section>

            {/* Shop Content */}
            <section className="shop-container">

                <div className="shop-topbar">
                    <div>
                        <h2>Our Products</h2>
                        <p>
                            Showing {filteredProducts.length} products
                        </p>
                    </div>

                    <div className="shop-controls">

                        {/* Search */}
                        <div className="shop-search">
                            <Search size={18} />

                            <input
                                type="text"
                                placeholder="Search products..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />

                            {search && (
                                <button
                                    onClick={() => setSearch("")}
                                    aria-label="Clear search"
                                >
                                    <X size={16} />
                                </button>
                            )}
                        </div>

                        {/* Sorting */}
                        <div className="shop-sort">
                            <ArrowUpDown size={17} />

                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                            >
                                <option value="default">Sort By</option>
                                <option value="low-high">
                                    Price: Low to High
                                </option>
                                <option value="high-low">
                                    Price: High to Low
                                </option>
                                <option value="name">Name</option>
                            </select>
                        </div>

                    </div>
                </div>

                <div className="shop-layout">

                    {/* Category Sidebar */}
                    <aside className="shop-sidebar">
                        <div className="category-heading">
                            <SlidersHorizontal size={19} />
                            <h3>Categories</h3>
                        </div>

                        <div className="category-list">
                            {categories.map((category) => (
                                <button
                                    key={category}
                                    className={
                                        selectedCategory === category
                                            ? "category-btn active"
                                            : "category-btn"
                                    }
                                    onClick={() => setSelectedCategory(category)}
                                >
                                    <span>{category}</span>

                                    {selectedCategory === category && (
                                        <span className="category-arrow">→</span>
                                    )}
                                </button>
                            ))}
                        </div>
                    </aside>

                    {/* Products Grid */}
                    <div className="shop-products">

                        {loading ? (
                            <div className="shop-message">
                                <div className="shop-loader"></div>
                                <h3>Loading Products...</h3>
                                <p>Please wait while we fetch our collection.</p>
                            </div>
                        ) : error ? (
                            <div className="shop-message">
                                <PackageOpen size={42} />
                                <h3>Unable to Load Products</h3>
                                <p>{error}</p>
                            </div>
                        ) : filteredProducts.length === 0 ? (
                            <div className="shop-message">
                                <PackageOpen size={45} />
                                <h3>No Products Found</h3>
                                <p>Try another search or category.</p>

                                <button
                                    className="shop-reset-btn"
                                    onClick={() => {
                                        setSearch("");
                                        setSelectedCategory("All");
                                    }}
                                >
                                    Clear Filters
                                </button>
                            </div>
                        ) : (
                            <div className="shop-grid">

                                {filteredProducts.map((product) => {
                                    const inStock = product.countInStock > 0;

                                    return (
                                        <article
                                            className="shop-product-card"
                                            key={product._id}
                                        >

                                            <Link
                                                to={`/product/${product._id}`}
                                                className="shop-product-image"
                                            >
                                                <img
                                                    src={product.imageUrl}
                                                    alt={product.name}
                                                    loading="lazy"
                                                />

                                                <span
                                                    className={
                                                        inStock
                                                            ? "stock-badge available"
                                                            : "stock-badge unavailable"
                                                    }
                                                >
                                                    {inStock ? "In Stock" : "Out of Stock"}
                                                </span>
                                            </Link>

                                            <div className="shop-product-info">

                                                <span className="shop-product-category">
                                                    {product.category}
                                                </span>

                                                <Link
                                                    to={`/product/${product._id}`}
                                                    className="shop-product-name"
                                                >
                                                    {product.name}
                                                </Link>

                                                <div className="shop-product-bottom">

                                                    <h3>
                                                        ₹{Number(product.price).toLocaleString("en-IN")}
                                                    </h3>

                                                    <button
                                                        className="shop-add-btn"
                                                        disabled={!inStock}
                                                        onClick={() => handleAddToCart(product)}
                                                        aria-label={`Add ${product.name} to cart`}
                                                        title={
                                                            inStock
                                                                ? "Add to Cart"
                                                                : "Out of Stock"
                                                        }
                                                    >
                                                        <ShoppingCart size={18} />
                                                    </button>

                                                </div>

                                            </div>
                                        </article>
                                    );
                                })}

                            </div>
                        )}

                    </div>
                </div>
            </section>

        </main>
    );
};

export default Shop;
