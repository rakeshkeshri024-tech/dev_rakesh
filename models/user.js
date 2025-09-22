const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Schema = mongoose.Schema;

const userSchema = new Schema({
    email: {
        type: String,
        required: true,
        unique: true, // हर यूजर का ईमेल यूनिक होगा
        lowercase: true // ईमेल को हमेशा लोअरकेस में सेव करेगा
    },
    password: {
        type: String,
        required: true
    }
});

// --- सबसे महत्वपूर्ण हिस्सा: पासवर्ड हैशिंग ---
// यह फंक्शन यूजर को डेटाबेस में सेव करने से 'पहले' चलेगा
userSchema.pre('save', async function(next) {
    // अगर पासवर्ड बदला नहीं गया है, तो कुछ न करें
    if (!this.isModified('password')) {
        return next();
    }

    try {
        // पासवर्ड को हैश करें
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
        next();
    } catch (error) {
        next(error);
    }
});


const User = mongoose.model('User', userSchema);

module.exports = User;