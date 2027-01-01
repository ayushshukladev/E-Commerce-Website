# 🛒 NetMart – E-Commerce Website

### Your One Shop For All Needs.

**🌐 Live Demo: https://netmart-t88a.onrender.com/**

NetMart is a full-stack MERN Stack E-Commerce Website designed to provide a smooth and user-friendly online shopping experience. Users can explore products, manage their shopping carts, place orders, and manage their accounts. It also includes an admin dashboard for managing products, users, and orders.

## ✨ Features

### 👤 User Features
- User Registration and Login
- Secure Authentication using JWT
- Browse and Explore Products
- Product Categories and Stock Availability
- Add Products to Shopping Cart
- Update and Remove Cart Items
- Secure Checkout and Order Placement
- View User Profile
- View Order History

### 🔐 Admin Dashboard
- Admin Authentication and Authorization
- Add New Products
- Edit and Delete Products
- Manage Product Inventory
- View Registered Users
- Manage Customer Orders
- Monitor Order Details

## 🛠️ Tech Stack

**Frontend**
- React.js
- React Router DOM
- CSS3
- JavaScript

**Backend**
- Node.js
- Express.js
- REST API
- JWT Authentication

**Database & Storage**
- MongoDB
- Mongoose
- Cloudinary

**Development Tools**
- Git & GitHub
- VS Code
- Postman
- npm

## 📂 Project Structure

```text
NetMart/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── model/
│   ├── routes/
│   └── server.js
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── pages/
│       ├── App.js
│       └── index.js
│
├── package.json
└── README.md
```

## ⚙️ Installation & Setup

**1. Clone the repository**

```bash
git clone https://github.com/ayushshukladev/E-Commerce-Website.git
```

**2. Navigate to the project directory**

```bash
cd E-Commerce-Website
```

**3. Install dependencies**

```bash
npm install
```

**4. Configure environment variables**

Create a `.env` file inside the backend directory and add:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

**5. Start the backend server**

```bash
npm run dev:server
```

**6. Start the frontend**

Open another terminal:

```bash
npm run dev:client
```

**7. Open in browser**

```text
http://localhost:3000
```

## 🔒 Security

- JWT-based authentication
- Protected API routes
- Admin role-based authorization
- Environment variables for sensitive credentials

## 🚀 Future Improvements

- Online Payment Gateway Integration
- Product Reviews and Ratings
- Wishlist Functionality
- Order Tracking
- Advanced Product Search and Filtering
- Responsive UI Enhancements

## 👨‍💻 Developer

**Ayush Shukla**

- GitHub: [@ayushshukladev](https://github.com/ayushshukladev)
- Project Repository: [NetMart – E-Commerce Website](https://github.com/ayushshukladev/E-Commerce-Website)

---

⭐ If you like this project, don't forget to star the repository!

**NetMart – Shop Smart, Live Better.**
