const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: {type: String, required: true},
    description: {type: String, required: true},
    price: {type: Number, required: true},
    imageUrl: {type: String, required: true},
    category: {type: String, required: true},
    countInStock: {type: Number, required: true},
    rating: {type: Number, default: 0},
    createdAt: {type: Date, default: Date.now},
    numReviews: {type: Number, default: 0},
});
const product = mongoose.model('Product', productSchema);
module.exports = product;