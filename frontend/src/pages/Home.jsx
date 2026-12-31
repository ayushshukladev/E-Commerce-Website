import { useEffect, useState, useCallback, useMemo, useRef } from "react";
import { Link } from "react-router-dom";
import ProductCart from "../components/ProductCart";
import "../styles/home.css";

const PRODUCT_CATEGORIES = [
    { id: "All", label: "All", match: [] },
    { id: "Electronics", label: "Electronics", match: ["electronics", "gadgets", "tech"] },
    { id: "Fashion", label: "Fashion", match: ["fashion", "clothing", "apparel"] },
    { id: "Footwear", label: "Footwear", match: ["footwear", "shoes", "sneakers"] },
    { id: "Accessories", label: "Accessories", match: ["accessories", "bags"] },
    { id: "Watches", label: "Watches", match: ["watches", "watch"] },
    { id: "Home & Living", label: "Home & Living", match: ["home & living", "home & kitchen", "home", "living", "kitchen"] },
    { id: "Beauty", label: "Beauty", match: ["beauty", "cosmetics", "skincare"] },
];

const renderCategoryIcon = (id) => {
    switch (id) {
        case "Electronics":
            return (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
                    <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
                </svg>
            );
        case "Fashion":
            return (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z" />
                </svg>
            );
        case "Footwear":
            return (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M2 16s1.5-2 4-2 4 2 6.5 2S17 14 20 14c1.5 0 2 .5 2 2v3H2v-3Z" />
                    <path d="M6 14 9 7l4 4 5-1 2 4" />
                </svg>
            );
        case "Accessories":
            return (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                    <path d="M3 6h18" />
                    <path d="M16 10a4 4 0 0 1-8 0" />
                </svg>
            );
        case "Watches":
            return (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="6" />
                    <polyline points="12 10 12 12 13.5 13.5" />
                    <path d="m16.13 7.66-.81-4.05a2 2 0 0 0-2-1.61h-2.68a2 2 0 0 0-2 1.61l-.78 4.05" />
                    <path d="m7.88 16.36.8 4a2 2 0 0 0 2 1.61h2.72a2 2 0 0 0 2-1.61l.81-4.05" />
                </svg>
            );
        case "Home & Living":
            return (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                    <polyline points="9 22 9 12 15 12 15 22" />
                </svg>
            );
        case "Beauty":
            return (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z" />
                </svg>
            );
        default:
            return (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="3" width="7" height="7" rx="1" />
                    <rect x="14" y="3" width="7" height="7" rx="1" />
                    <rect x="3" y="14" width="7" height="7" rx="1" />
                    <rect x="14" y="14" width="7" height="7" rx="1" />
                </svg>
            );
    }
};

const HERO_SLIDES = [
    {
        id: "fashion",
        category: "Fashion & Clothing",
        caption: "Refined everyday essentials",
        src: "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=1200&q=85",
        alt: "Curated fashion and clothing collection displayed in warm studio lighting",
    },
    {
        id: "sneakers",
        category: "Sneakers & Footwear",
        caption: "Built for motion & comfort",
        src: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=85",
        alt: "Vibrant athletic sneaker showcased on a clean minimalist background",
    },
    {
        id: "electronics",
        category: "Electronics & Gadgets",
        caption: "Sound & tech, elevated",
        src: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=85",
        alt: "Modern wireless over-ear headphones styled on a bold studio surface",
    },
    {
        id: "watches",
        category: "Watches & Accessories",
        caption: "Timeless precision pieces",
        src: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=85",
        alt: "Minimalist wristwatch photographed in crisp editorial lighting",
    },
    {
        id: "home",
        category: "Home & Lifestyle",
        caption: "Designed for modern living",
        src: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=1200&q=85",
        alt: "Minimalist ceramic home and lifestyle mug set on a clean table",
    },
];

const SLIDE_INTERVAL_MS = 4500;

const Home = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [toastMessage, setToastMessage] = useState("");
    const toastTimerRef = useRef(null);

    // Hero carousel state
    const [activeIndex, setActiveIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const [failedImages, setFailedImages] = useState({});

    const totalSlides = HERO_SLIDES.length;

    const goToNext = useCallback(() => {
        if (totalSlides === 0) return;
        setActiveIndex((prev) => (prev + 1) % totalSlides);
    }, [totalSlides]);

    const goToPrev = useCallback(() => {
        if (totalSlides === 0) return;
        setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
    }, [totalSlides]);

    const goToSlide = useCallback((index) => {
        setActiveIndex(index);
    }, []);

    // Automatic slide switching; resets cleanly after manual navigation
    useEffect(() => {
        if (isPaused || totalSlides <= 1) return;

        const intervalId = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % totalSlides);
        }, SLIDE_INTERVAL_MS);

        return () => clearInterval(intervalId);
    }, [isPaused, activeIndex, totalSlides]);

    const handleSliderKeyDown = (event) => {
        if (event.key === "ArrowRight") {
            event.preventDefault();
            goToNext();
        } else if (event.key === "ArrowLeft") {
            event.preventDefault();
            goToPrev();
        }
    };

    const handleImageError = (id) => {
        setFailedImages((prev) => ({ ...prev, [id]: true }));
    };

    const handleExploreClick = (event) => {
        const target = document.getElementById("featured-products");
        if (target) {
            event.preventDefault();
            target.scrollIntoView({ behavior: "smooth" });
        }
    };

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await fetch("/api/products");

                if (!res.ok) {
                    throw new Error(`Failed to load products: ${res.status}`);
                }

                const data = await res.json();
                setProducts(Array.isArray(data) ? data : []);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    useEffect(() => {
        return () => {
            if (toastTimerRef.current) {
                clearTimeout(toastTimerRef.current);
            }
        };
    }, []);

    const showToast = useCallback((message) => {
        setToastMessage(message);
        if (toastTimerRef.current) {
            clearTimeout(toastTimerRef.current);
        }
        toastTimerRef.current = setTimeout(() => {
            setToastMessage("");
        }, 2800);
    }, []);

    const filteredProducts = useMemo(() => {
        if (selectedCategory === "All") {
            return products;
        }
        const catObj = PRODUCT_CATEGORIES.find((c) => c.id === selectedCategory);
        const matchList = catObj ? catObj.match : [selectedCategory.toLowerCase()];

        return products.filter((product) => {
            const rawCat = String(product?.category || "").trim().toLowerCase();
            if (!rawCat) return false;
            return matchList.some(
                (keyword) => rawCat === keyword || rawCat.includes(keyword)
            );
        });
    }, [products, selectedCategory]);

    const formatCounter = (num) => String(num).padStart(2, "0");
    const activeSlide = HERO_SLIDES[activeIndex] || HERO_SLIDES[0];

    return (
        <div className="home">
            {/* HERO SECTION */}
            <section className="hero" aria-label="Welcome to NetMart">
                <div className="hero__bg-glow hero__bg-glow--top" aria-hidden="true" />
                <div className="hero__bg-glow hero__bg-glow--bottom" aria-hidden="true" />

                <div className="hero__inner">
                    {/* LEFT COLUMN — TEXT CONTENT */}
                    <div className="hero__content">
                        <span className="hero__eyebrow">
                            <span className="hero__eyebrow-dot" aria-hidden="true" />
                            Discover the Difference.
                        </span>

                        <h1 className="hero__title">
                            Welcome to{" "}
                            <span className="hero__title-accent">NetMart</span>
                            {" "}{" "}

                        </h1>

                        <p className="hero__description">
                            Your One Shop For All Needs.
                        </p>

                        <div className="hero__actions">
                            <Link to="/shop" className="hero__btn hero__btn--primary">
                                <span>Shop Now</span>
                                <svg
                                    className="hero__btn-icon"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2.2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                >
                                    <path d="M5 12h14" />
                                    <path d="m12 5 7 7-7 7" />
                                </svg>
                            </Link>

                            <a
                                href="#featured-products"
                                onClick={handleExploreClick}
                                className="hero__btn hero__btn--secondary"
                            >
                                <svg
                                    className="hero__btn-icon"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                >
                                    <rect x="3" y="3" width="7" height="7" rx="1" />
                                    <rect x="14" y="3" width="7" height="7" rx="1" />
                                    <rect x="3" y="14" width="7" height="7" rx="1" />
                                    <rect x="14" y="14" width="7" height="7" rx="1" />
                                </svg>
                                <span>Explore Products</span>
                            </a>
                        </div>
                    </div>

                    {/* RIGHT COLUMN — AUTOMATIC IMAGE SLIDER */}
                    {totalSlides > 0 && (
                        <div
                            className="hero__slider"
                            role="region"
                            aria-roledescription="carousel"
                            aria-label="Featured product collections"
                            tabIndex={0}
                            onMouseEnter={() => setIsPaused(true)}
                            onMouseLeave={() => setIsPaused(false)}
                            onKeyDown={handleSliderKeyDown}
                        >
                            <div className="hero__slider-frame">
                                {HERO_SLIDES.map((slide, index) => {
                                    const isActive = index === activeIndex;
                                    const isFailed = Boolean(failedImages[slide.id]);

                                    return (
                                        <div
                                            key={slide.id}
                                            className={`hero__slide ${isActive ? "hero__slide--active" : ""}`}
                                            aria-hidden={!isActive}
                                        >
                                            {isFailed ? (
                                                <div className="hero__slide-fallback">
                                                    <span className="hero__fallback-label">
                                                        NetMart Collection
                                                    </span>
                                                    <span className="hero__fallback-title">
                                                        {slide.category}
                                                    </span>
                                                </div>
                                            ) : (
                                                <img
                                                    src={slide.src}
                                                    alt={slide.alt}
                                                    className="hero__slide-img"
                                                    loading={index === 0 ? "eager" : "lazy"}
                                                    onError={() => handleImageError(slide.id)}
                                                />
                                            )}
                                            <div className="hero__slide-scrim" aria-hidden="true" />
                                        </div>
                                    );
                                })}

                                {/* TOP BAR: CATEGORY TAG & COUNTER */}
                                <div className="hero__slider-top">
                                    <span className="hero__category-pill">
                                        {activeSlide.category}
                                    </span>
                                    <span className="hero__counter" aria-live="polite">
                                        {formatCounter(activeIndex + 1)} / {formatCounter(totalSlides)}
                                    </span>
                                </div>

                                {/* NAVIGATION ARROWS */}
                                <button
                                    type="button"
                                    className="hero__arrow hero__arrow--prev"
                                    onClick={goToPrev}
                                    aria-label="Previous slide"
                                >
                                    <svg
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2.2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        aria-hidden="true"
                                    >
                                        <path d="m15 18-6-6 6-6" />
                                    </svg>
                                </button>

                                <button
                                    type="button"
                                    className="hero__arrow hero__arrow--next"
                                    onClick={goToNext}
                                    aria-label="Next slide"
                                >
                                    <svg
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2.2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        aria-hidden="true"
                                    >
                                        <path d="m9 18 6-6-6-6" />
                                    </svg>
                                </button>

                                {/* BOTTOM BAR: CAPTION & PAGINATION DOTS */}
                                <div className="hero__slider-bottom">
                                    <p className="hero__slide-caption">
                                        {activeSlide.caption}
                                    </p>

                                    <div
                                        className="hero__dots"
                                        role="tablist"
                                        aria-label="Choose a collection slide"
                                    >
                                        {HERO_SLIDES.map((slide, index) => {
                                            const isActive = index === activeIndex;
                                            return (
                                                <button
                                                    key={slide.id}
                                                    type="button"
                                                    role="tab"
                                                    aria-selected={isActive}
                                                    aria-label={`Show ${slide.category}`}
                                                    className={`hero__dot ${isActive ? "hero__dot--active" : ""}`}
                                                    onClick={() => goToSlide(index)}
                                                />
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>

                            {/* DECORATIVE OFFSET ACCENT */}
                            <div className="hero__slider-accent" aria-hidden="true" />
                        </div>
                    )}
                </div>
            </section>

            <section id="featured-products" className="home__products">
                <div className="home__products-inner">
                    <div className="home__products-header">
                        <div>
                            <h2 className="home__products-title">Featured Products</h2>
                            <p className="home__products-subtitle">
                                Discover our handpicked products, selected just for you.
                            </p>
                        </div>

                        <Link to="/shop" className="home__view-all">
                            <span>View All Products</span>
                            <span aria-hidden="true">→</span>
                        </Link>
                    </div>

                    {/* HORIZONTAL CATEGORY NAVIGATION */}
                    <div
                        className="home__categories"
                        role="tablist"
                        aria-label="Filter products by category"
                    >
                        {PRODUCT_CATEGORIES.map((category) => {
                            const isActive = selectedCategory === category.id;
                            return (
                                <button
                                    key={category.id}
                                    type="button"
                                    role="tab"
                                    aria-selected={isActive}
                                    className={`home__category-pill ${isActive ? "home__category-pill--active" : ""
                                        }`}
                                    onClick={() => setSelectedCategory(category.id)}
                                >
                                    {renderCategoryIcon(category.id)}
                                    <span>{category.label}</span>
                                </button>
                            );
                        })}
                    </div>

                    {loading ? (
                        <div className="products-grid" aria-busy="true">
                            {[0, 1, 2, 3].map((idx) => (
                                <div key={idx} className="home__skeleton-card" />
                            ))}
                        </div>
                    ) : filteredProducts.length > 0 ? (
                        <div key={selectedCategory} className="products-grid">
                            {filteredProducts.map((product, index) => (
                                <ProductCart
                                    key={product._id || product.id}
                                    product={product}
                                    onNotify={showToast}
                                    style={{ animationDelay: `${Math.min(index, 7) * 55}ms` }}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="home__empty">
                            <p className="home__empty-title">
                                No products found in {selectedCategory}
                            </p>
                            <p className="home__empty-text">
                                Try selecting another category to explore more items from NetMart.
                            </p>
                            <button
                                type="button"
                                className="home__empty-btn"
                                onClick={() => setSelectedCategory("All")}
                            >
                                View All Products
                            </button>
                        </div>
                    )}
                </div>
            </section>

            {/* TOAST NOTIFICATION */}
            {toastMessage && (
                <div className="home__toast" role="status" aria-live="polite">
                    <span className="home__toast-icon" aria-hidden="true">
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M20 6 9 17l-5-5" />
                        </svg>
                    </span>
                    <span>{toastMessage}</span>
                </div>
            )}
        </div>
    );
};

export default Home;
