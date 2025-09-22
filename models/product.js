const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// यह हमारे प्रोडक्ट का ब्लूप्रिंट है
const productSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    imageUrl: {
        type: String,
        required: true
    },
    productId: {
        type: String,
        required: true,
        unique: true
    }
});

// इस ब्लूप्रिंट का उपयोग करके एक मॉडल बनाएं
const Product = mongoose.model('Product', productSchema);

// इस मॉडल को दूसरी फाइलों में उपयोग करने के लिए एक्सपोर्ट करें
module.exports = Product;