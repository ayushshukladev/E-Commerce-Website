const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const User = require('./model/user');
const Product = require('./model/Product');
const Order = require('./model/Order');

dotenv.config();

const seedData = async () => {
    try {
        await connectDB();

        // Clear existing data
        await Order.deleteMany({});
        await Product.deleteMany({});
        await User.deleteMany({});
        console.log('Cleared existing users, products, and orders.');

        // Hash passwords
        const salt = await bcrypt.genSalt(10);
        const adminPassword = await bcrypt.hash('admin123', salt);
        const userPassword = await bcrypt.hash('password123', salt);

        // 1. Seed Users
        const users = await User.insertMany([
            {
                name: 'Admin User',
                email: 'admin@netmart.com',
                password: adminPassword,
                role: 'admin',
                verified: true,
            },
            {
                name: 'Aarav Sharma',
                email: 'aarav@example.com',
                password: userPassword,
                role: 'user',
                verified: true,
            },
            {
                name: 'Priya Patel',
                email: 'priya@example.com',
                password: userPassword,
                role: 'user',
                verified: true,
            },
            {
                name: 'Rohan Verma',
                email: 'rohan@example.com',
                password: userPassword,
                role: 'user',
                verified: false,
            },
            {
                name: 'Sneha Nair',
                email: 'sneha@example.com',
                password: userPassword,
                role: 'user',
                verified: true,
            },
        ]);
        console.log(`Seeded ${users.length} users.`);

        // 2. Seed Products
        const products = await Product.insertMany([
            {
                name: 'Wireless Noise-Cancelling Headphones',
                description: 'Over-ear Bluetooth headphones with active noise cancellation, 30-hour battery life, and deep bass sound.',
                price: 4999,
                imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600',
                category: 'Electronics',
                countInStock: 25,
                rating: 4.6,
                numReviews: 128,
            },
            {
                name: 'Smart Fitness Watch Pro',
                description: 'Track heart rate, sleep, workouts, and notifications with a bright AMOLED display and water resistance.',
                price: 3499,
                imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600',
                category: 'Electronics',
                countInStock: 40,
                rating: 4.4,
                numReviews: 94,
            },
            {
                name: 'Mechanical Gaming Keyboard',
                description: 'Compact RGB backlit mechanical keyboard with tactile blue switches and detachable USB-C cable.',
                price: 2799,
                imageUrl: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600',
                category: 'Electronics',
                countInStock: 18,
                rating: 4.7,
                numReviews: 73,
            },
            {
                name: 'Classic Leather Backpack',
                description: 'Durable everyday backpack with a padded 15-inch laptop sleeve and multiple organizer pockets.',
                price: 2199,
                imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600',
                category: 'Accessories',
                countInStock: 30,
                rating: 4.5,
                numReviews: 61,
            },
            {
                name: 'Running Sneakers Air',
                description: 'Lightweight breathable mesh running shoes with cushioned foam soles for all-day comfort.',
                price: 2999,
                imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600',
                category: 'Fashion',
                countInStock: 50,
                rating: 4.3,
                numReviews: 112,
            },
            {
                name: 'Cotton Slim-Fit Jacket',
                description: 'Casual zip-up cotton jacket ideal for layering in mild weather, with front utility pockets.',
                price: 1899,
                imageUrl: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600',
                category: 'Fashion',
                countInStock: 22,
                rating: 4.2,
                numReviews: 45,
            },
            {
                name: 'Minimalist Ceramic Coffee Mug Set',
                description: 'Set of 4 matte-finish ceramic mugs (350 ml each), microwave and dishwasher safe.',
                price: 899,
                imageUrl: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600',
                category: 'Home & Kitchen',
                countInStock: 60,
                rating: 4.8,
                numReviews: 88,
            },
            {
                name: 'Stainless Steel Insulated Bottle',
                description: 'Double-wall vacuum insulated 750 ml water bottle that keeps drinks cold for 24 hours or hot for 12 hours.',
                price: 699,
                imageUrl: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600',
                category: 'Home & Kitchen',
                countInStock: 75,
                rating: 4.5,
                numReviews: 150,
            },
            {
                name: 'Non-Slip Yoga Mat',
                description: 'Extra-thick 6mm eco-friendly TPE yoga mat with carrying strap for home and studio workouts.',
                price: 999,
                imageUrl: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=600',
                category: 'Fitness',
                countInStock: 35,
                rating: 4.4,
                numReviews: 53,
            },
            {
                name: 'Polarized Aviator Sunglasses',
                description: 'UV400 protection polarized lenses with lightweight metal frames and protective carry case.',
                price: 1299,
                imageUrl: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600',
                category: 'Accessories',
                countInStock: 45,
                rating: 4.1,
                numReviews: 39,
            },
        ]);
        console.log(`Seeded ${products.length} products.`);

        // 3. Seed Orders
        const [, aarav, priya, rohan, sneha] = users;

        const ordersData = [
            {
                user: aarav._id,
                items: [
                    { productId: products[0]._id, quantity: 1, price: products[0].price },
                    { productId: products[7]._id, quantity: 2, price: products[7].price },
                ],
                totalPrice: products[0].price + products[7].price * 2,
                address: {
                    Fullname: 'Aarav Sharma',
                    street: '42 MG Road, Indiranagar',
                    City: 'Bengaluru',
                    Postalcode: '560038',
                    country: 'India',
                },
                paymentId: 'pay_dummy_1001',
                status: 'delivered',
            },
            {
                user: priya._id,
                items: [
                    { productId: products[1]._id, quantity: 1, price: products[1].price },
                    { productId: products[8]._id, quantity: 1, price: products[8].price },
                ],
                totalPrice: products[1].price + products[8].price,
                address: {
                    Fullname: 'Priya Patel',
                    street: '18 Ring Road, Navrangpura',
                    City: 'Ahmedabad',
                    Postalcode: '380009',
                    country: 'India',
                },
                paymentId: 'pay_dummy_1002',
                status: 'shipped',
            },
            {
                user: rohan._id,
                items: [
                    { productId: products[2]._id, quantity: 1, price: products[2].price },
                ],
                totalPrice: products[2].price,
                address: {
                    Fullname: 'Rohan Verma',
                    street: '7 Connaught Place',
                    City: 'New Delhi',
                    Postalcode: '110001',
                    country: 'India',
                },
                paymentId: 'pay_dummy_1003',
                status: 'pending',
            },
            {
                user: sneha._id,
                items: [
                    { productId: products[4]._id, quantity: 1, price: products[4].price },
                    { productId: products[6]._id, quantity: 1, price: products[6].price },
                    { productId: products[9]._id, quantity: 1, price: products[9].price },
                ],
                totalPrice: products[4].price + products[6].price + products[9].price,
                address: {
                    Fullname: 'Sneha Nair',
                    street: '105 Marine Drive',
                    City: 'Kochi',
                    Postalcode: '682031',
                    country: 'India',
                },
                paymentId: 'pay_dummy_1004',
                status: 'delivered',
            },
            {
                user: aarav._id,
                items: [
                    { productId: products[3]._id, quantity: 1, price: products[3].price },
                    { productId: products[5]._id, quantity: 1, price: products[5].price },
                ],
                totalPrice: products[3].price + products[5].price,
                address: {
                    Fullname: 'Aarav Sharma',
                    street: '42 MG Road, Indiranagar',
                    City: 'Bengaluru',
                    Postalcode: '560038',
                    country: 'India',
                },
                paymentId: 'pay_dummy_1005',
                status: 'pending',
            },
        ];

        const orders = await Order.insertMany(ordersData);
        console.log(`Seeded ${orders.length} orders.`);

        console.log('\nDatabase seeded successfully!');
        console.log('Sample logins:');
        console.log('  Admin -> admin@netmart.com / admin123');
        console.log('  User  -> aarav@example.com / password123');
    } catch (error) {
        console.error('Seed Error:', error);
        process.exitCode = 1;
    } finally {
        await mongoose.connection.close();
    }
};

seedData();
