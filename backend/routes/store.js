const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const nodemailer = require('nodemailer');

// Get all products
router.get('/products', async (req, res) => {
    try {
        let products = await Product.find();
        if (products.length === 0) {
            // Seed if empty
            const seeds = [
                { name: "Urea", price: 300, category: "Nitrogen", image: "urea.jpg", description: "High nitrogen content fertilizer" },
                { name: "DAP", price: 1200, category: "Phosphorus", image: "dap.jpg", description: "Di-ammonium Phosphate" },
                { name: "MOP", price: 850, category: "Potassium", image: "mop.jpg", description: "Muriate of Potash" },
                { name: "NPK 19-19-19", price: 900, category: "Complex", image: "npk.jpg", description: "Balanced fertilizer" }
            ];
            await Product.insertMany(seeds);
            products = await Product.find();
        }
        res.json(products);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Purchase / Checkout
router.post('/checkout', async (req, res) => {
    const { user_email, cart_items, total_amount } = req.body;

    if (!user_email || !cart_items) {
        return res.status(400).json({ error: "Missing details" });
    }

    // Mock Payment Processing
    const paymentSuccess = true;

    if (paymentSuccess) {
        // Send Email
        try {
            const transporter = nodemailer.createTransport({
                service: 'gmail',
                auth: {
                    user: process.env.EMAIL_USER,
                    pass: process.env.EMAIL_PASS
                }
            });

            const mailOptions = {
                from: process.env.EMAIL_USER,
                to: user_email,
                subject: 'Order Confirmation - AgriConnect',
                text: `Thank you for your order!\n\nUser: ${user_email}\nTotal: ₹${total_amount}\nItems: ${JSON.stringify(cart_items)}\n\nOrder Status: Processing`
            };

            // We don't await this to fail the request if email fails (unless critical), 
            // but usually we should. For now, wrap in try-catch but don't block.
            // However user didn't give credentials yet so it might fail.
            transporter.sendMail(mailOptions, (error, info) => {
                if (error) {
                    console.log("Email error: " + error);
                } else {
                    console.log('Email sent: ' + info.response);
                }
            });
        } catch (e) {
            console.log("Email setup error: " + e);
        }

        res.json({ success: true, message: "Order placed successfully!" });
    } else {
        res.status(400).json({ success: false, message: "Payment failed" });
    }
});

module.exports = router;
