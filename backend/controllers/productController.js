
const Product = require('../model/Product');
const cloudinary = require('../config/cloudinary');

// ==========================================
// GET ALL PRODUCTS
// ==========================================
const getProduct = async (req, res) => {
    try {
        const products = await Product.find({});
        res.status(200).json(products);

    } catch (error) {
        console.error("Get Products Error:", error);

        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};


// ==========================================
// GET PRODUCT BY ID
// ==========================================
const getproductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (product) {
            res.status(200).json(product);
        } else {
            res.status(404).json({
                message: "Product not found"
            });
        }

    } catch (error) {
        console.error("Get Product By ID Error:", error);

        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};


// ==========================================
// CREATE NEW PRODUCT
// ==========================================
const createProduct = async (req, res) => {
    console.log("NEW CREATE PRODUCT CONTROLLER RUNNING");
    try {
        console.log("Request Body:", req.body);
        console.log("Uploaded File:", req.file);

        const {
            name,
            description,
            price,
            category,
            stock
        } = req.body;

        let imageUrl = '';

        // Upload image to Cloudinary
        if (req.file) {
            const result = await cloudinary.uploader.upload(
                req.file.path
            );
            imageUrl = result.secure_url;
        }

        // Check required image
        if (!imageUrl) {
            return res.status(400).json({
                message: "Product image is required"
            });
        }

        // Create product using correct schema fields
        const products = new Product({
            name,
            description,
            price,
            category,
            countInStock: stock,
            imageUrl: imageUrl
        });

        // Save product to MongoDB
        const savedProduct = await products.save();

        console.log("Product Created Successfully:", savedProduct);

        res.status(201).json(savedProduct);

    } catch (error) {
        console.error("Create Product Error:", error);

        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};


// ==========================================
// UPDATE PRODUCT
// ==========================================
const updateProduct = async (req, res) => {
    try {
        const products = await Product.findById(req.params.id);

        if (!products) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        const {
            name,
            description,
            price,
            category,
            stock
        } = req.body;

        // Update text fields
        if (name !== undefined) {
            products.name = name;
        }

        if (description !== undefined) {
            products.description = description;
        }

        if (price !== undefined) {
            products.price = price;
        }

        if (category !== undefined) {
            products.category = category;
        }

        // Correct schema field mapping
        if (stock !== undefined) {
            products.countInStock = stock;
        }

        // Update image if a new file is uploaded
        if (req.file) {
            const result = await cloudinary.uploader.upload(
                req.file.path
            );
            products.imageUrl = result.secure_url;
        }

        const updatedProduct = await products.save();

        console.log("Product Updated Successfully:", updatedProduct);

        res.status(200).json(updatedProduct);

    } catch (error) {
        console.error("Update Product Error:", error);

        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};


// ==========================================
// DELETE PRODUCT
// ==========================================
const deleteProduct = async (req, res) => {
    try {
        const products = await Product.findById(req.params.id);

        if (products) {
            await Product.findByIdAndDelete(req.params.id);

            res.status(200).json({
                message: "Product removed successfully"
            });

        } else {
            res.status(404).json({
                message: "Product not found"
            });
        }

    } catch (error) {
        console.error("Delete Product Error:", error);

        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};


// ==========================================
// EXPORT CONTROLLERS
// ==========================================
module.exports = {
    getProducts: getProduct,
    getProductById: getproductById,
    createProduct,
    updateProduct,
    deleteProduct
};
