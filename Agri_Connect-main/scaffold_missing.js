const fs = require("fs");
const path = require("path");

const controllers = {
  "authController.js": `exports.sendOtp = async (req, res) => { res.json({ msg: 'OTP sent' }); };\nexports.verifyOtp = async (req, res) => { res.json({ msg: 'OTP verified' }); };`,
  "userController.js": `exports.getProfile = async (req, res) => { res.json({ user: {} }); };\nexports.verifyUser = async (req, res) => { res.json({ msg: 'User verified' }); };`,
  "cropController.js": `exports.addCrop = async (req, res) => { res.json({ msg: 'Crop added' }); };\nexports.listCrops = async (req, res) => { res.json({ crops: [] }); };\nexports.searchCrops = async (req, res) => { res.json({ results: [] }); };`,
  "orderController.js": `exports.createOrder = async (req, res) => { res.json({ msg: 'Order created' }); };\nexports.getHistory = async (req, res) => { res.json({ history: [] }); };\nexports.confirmDelivery = async (req, res) => { res.json({ msg: 'Delivery confirmed' }); };`,
  "paymentController.js": `exports.initiatePayment = async (req, res) => { res.json({ msg: 'Payment initiated' }); };\nexports.releasePayment = async (req, res) => { res.json({ msg: 'Payment released' }); };`,
  "logisticsController.js": `exports.getDrones = async (req, res) => { res.json({ drones: [] }); };\nexports.deployDrone = async (req, res) => { res.json({ msg: 'Drone deployed' }); };\nexports.updateFlight = async (req, res) => { res.json({ msg: 'Flight updated' }); };`,
  "adminController.js": `exports.getAnalytics = async (req, res) => { res.json({ analytics: {} }); };\nexports.resolveDispute = async (req, res) => { res.json({ msg: 'Dispute resolved' }); };`,
};

for (const [name, content] of Object.entries(controllers)) {
  fs.writeFileSync(path.join(__dirname, "server/controllers", name), content);
}

const routes = {
  "authRoutes.js": `const express = require('express');\nconst router = express.Router();\nconst authController = require('../controllers/authController');\n\nrouter.post('/send-otp', authController.sendOtp);\nrouter.post('/verify-otp', authController.verifyOtp);\n\nmodule.exports = router;`,
  "userRoutes.js": `const express = require('express');\nconst router = express.Router();\nconst userController = require('../controllers/userController');\n\nrouter.get('/profile', userController.getProfile);\nrouter.post('/verify', userController.verifyUser);\n\nmodule.exports = router;`,
  "cropRoutes.js": `const express = require('express');\nconst router = express.Router();\nconst cropController = require('../controllers/cropController');\n\nrouter.post('/add', cropController.addCrop);\nrouter.get('/list', cropController.listCrops);\nrouter.get('/search', cropController.searchCrops);\n\nmodule.exports = router;`,
  "orderRoutes.js": `const express = require('express');\nconst router = express.Router();\nconst orderController = require('../controllers/orderController');\n\nrouter.post('/create', orderController.createOrder);\nrouter.get('/history', orderController.getHistory);\nrouter.post('/confirm-delivery', orderController.confirmDelivery);\n\nmodule.exports = router;`,
  "paymentRoutes.js": `const express = require('express');\nconst router = express.Router();\nconst paymentController = require('../controllers/paymentController');\n\nrouter.post('/initiate', paymentController.initiatePayment);\nrouter.post('/release', paymentController.releasePayment);\n\nmodule.exports = router;`,
  "logisticsRoutes.js": `const express = require('express');\nconst router = express.Router();\nconst logisticsController = require('../controllers/logisticsController');\n\nrouter.get('/drones', logisticsController.getDrones);\nrouter.post('/deploy-drone', logisticsController.deployDrone);\nrouter.post('/update-flight', logisticsController.updateFlight);\n\nmodule.exports = router;`,
  "adminRoutes.js": `const express = require('express');\nconst router = express.Router();\nconst adminController = require('../controllers/adminController');\n\nrouter.get('/analytics', adminController.getAnalytics);\nrouter.post('/resolve-dispute', adminController.resolveDispute);\n\nmodule.exports = router;`,
};

for (const [name, content] of Object.entries(routes)) {
  fs.writeFileSync(path.join(__dirname, "server/routes", name), content);
}

const config = {
  "db.js": `const mongoose = require('mongoose');\n\nconst connectDB = async () => {\n  try {\n    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/agriconnect');\n    console.log('MongoDB Connected');\n  } catch (error) {\n    console.error('MongoDB connection failed:', error.message);\n    process.exit(1);\n  }\n};\n\nmodule.exports = connectDB;`,
  "redis.js": `// Placeholder for Redis caching setup\nmodule.exports = {};`,
  "kafka.js": `// Placeholder for Kafka event streaming setup\nmodule.exports = {};`,
};

for (const [name, content] of Object.entries(config)) {
  fs.writeFileSync(path.join(__dirname, "server/config", name), content);
}

const components = {
  "VoiceInput.jsx": `import React from 'react';\n\nexport default function VoiceInput({ onResult }) {\n  return (\n    <button className="bg-agri-green text-white p-4 rounded-full shadow-lg">\n      🎤 Tap to Speak\n    </button>\n  );\n}`,
  "EscrowPayment.jsx": `import React from 'react';\n\nexport default function EscrowPayment({ amount, onPay }) {\n  return (\n    <div className="border p-4 rounded-lg bg-green-50">\n      <h3 className="font-bold text-lg mb-2">Secure Escrow Payment</h3>\n      <p className="mb-4">Amount to lock: ₹{amount}</p>\n      <button onClick={onPay} className="bg-green-600 text-white px-4 py-2 rounded">Pay to Escrow</button>\n    </div>\n  );\n}`,
  "DroneMap.jsx": `import React from 'react';\n\nexport default function DroneMap({ drones }) {\n  return (\n    <div className="bg-gray-900 rounded-xl p-4 min-h-[300px] flex items-center justify-center text-gray-500">\n      Drone Tracking Map Component\n    </div>\n  );\n}`,
};

for (const [name, content] of Object.entries(components)) {
  fs.writeFileSync(
    path.join(__dirname, "client/src/components", name),
    content,
  );
}

console.log("Empty folders properly populated!");
