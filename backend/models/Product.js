const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String },
    price: { type: Number, required: true },
    category: { type: String },
    image: { type: String }, // URL or placeholder
    stock: { type: Number, default: 100 }
});

module.exports = mongoose.model('Product', ProductSchema);
