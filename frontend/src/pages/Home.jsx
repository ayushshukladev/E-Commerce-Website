
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ProductCart from "../components/ProductCart";

const Home = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await fetch("/api/products");

                if (!res.ok) {
                    throw new Error(`Failed to load products: ${res.status}`);
                }

                const data = await res.json();
                setProducts(Array.isArray(data) ? data.slice(0, 4) : []);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    return (
        <div className="home">
            <h1>Welcome to NetMart</h1>
            <p>Your One Shop For All Needs.</p>
            <Link to="/shop" className="btn">
                Start Shopping
            </Link>

            <section className="home__products">
                <h2>Featured Products</h2>
                {loading ? (
                    <p>Loading products...</p>
                ) : products.length > 0 ? (
                    <div className="home__products-grid">
                        {products.map((product) => (
                            <ProductCart
                                key={product._id || product.id}
                                product={product}
                            />
                        ))}
                    </div>
                ) : (
                    <p>No products available.</p>
                )}
            </section>
        </div>
    );
};

export default Home;
