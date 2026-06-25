const fs = require("fs");
const path = require("path");

const dirs = [
  "server",
  "server/config",
  "server/controllers",
  "server/models",
  "server/routes",
  "client",
  "client/src",
  "client/src/apps",
  "client/src/components",
  "infra",
  "infra/k8s",
];

dirs.forEach((d) => {
  fs.mkdirSync(path.join(__dirname, d), { recursive: true });
});

// Write models
const models = {
  "User.js": `const mongoose = require('mongoose');\n\nconst UserSchema = new mongoose.Schema({\n  phone: { type: String, required: true, unique: true },\n  role: { type: String, enum: ['FARMER', 'CONSUMER', 'MEESEVA_AGENT', 'ENTERPRISE', 'LOGISTICS', 'ADMIN'], required: true },\n  device_fingerprint: String,\n  is_verified: { type: Boolean, default: false },\n  reputation_score: { type: Number, default: 100 }\n}, { timestamps: true });\n\nmodule.exports = mongoose.model('User', UserSchema);`,

  "OTP.js": `const mongoose = require('mongoose');\n\nconst OTPSchema = new mongoose.Schema({\n  phone: { type: String, required: true },\n  otp: { type: String, required: true },\n  expires_at: { type: Date, required: true },\n  channel: { type: String, enum: ['SMS', 'IVR'] }\n}, { timestamps: true });\n\nmodule.exports = mongoose.model('OTP', OTPSchema);`,

  "FarmerProfile.js": `const mongoose = require('mongoose');\n\nconst FarmerProfileSchema = new mongoose.Schema({\n  user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },\n  name: String,\n  village: String,\n  land_size_acres: Number,\n  verified_by_agent: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }\n}, { timestamps: true });\n\nmodule.exports = mongoose.model('FarmerProfile', FarmerProfileSchema);`,

  "ConsumerProfile.js": `const mongoose = require('mongoose');\n\nconst ConsumerProfileSchema = new mongoose.Schema({\n  user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },\n  name: String,\n  address: String,\n  subscription_active: Boolean\n}, { timestamps: true });\n\nmodule.exports = mongoose.model('ConsumerProfile', ConsumerProfileSchema);`,

  "Crop.js": `const mongoose = require('mongoose');\n\nconst CropSchema = new mongoose.Schema({\n  farmer_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },\n  name: String,\n  quantity_kg: Number,\n  price_per_kg: Number,\n  image_url: String,\n  listed_via: { type: String, enum: ['APP', 'IVR', 'MEESEVA'] },\n  status: { type: String, enum: ['AVAILABLE', 'BIDDING', 'SOLD'] }\n}, { timestamps: true });\n\nmodule.exports = mongoose.model('Crop', CropSchema);`,

  "Order.js": `const mongoose = require('mongoose');\n\nconst OrderSchema = new mongoose.Schema({\n  buyer_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },\n  crop_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Crop' },\n  quantity: Number,\n  total_price: Number,\n  status: { type: String, enum: ['PENDING', 'PAID_ESCROW', 'IN_TRANSIT', 'DELIVERED', 'DISPUTED'] }\n}, { timestamps: true });\n\nmodule.exports = mongoose.model('Order', OrderSchema);`,

  "Payment.js": `const mongoose = require('mongoose');\n\nconst PaymentSchema = new mongoose.Schema({\n  order_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Order' },\n  amount: Number,\n  payment_method: String,\n  status: String\n}, { timestamps: true });\n\nmodule.exports = mongoose.model('Payment', PaymentSchema);`,

  "EscrowWallet.js": `const mongoose = require('mongoose');\n\nconst EscrowWalletSchema = new mongoose.Schema({\n  order_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Order' },\n  amount: Number,\n  status: { type: String, enum: ['HELD', 'RELEASED_TO_FARMER', 'REFUNDED'] },\n  payment_method: { type: String, enum: ['UPI', 'BANK_TRANSFER', 'MEESEVA_CASH'] }\n}, { timestamps: true });\n\nmodule.exports = mongoose.model('EscrowWallet', EscrowWalletSchema);`,

  "Review.js": `const mongoose = require('mongoose');\n\nconst ReviewSchema = new mongoose.Schema({\n  reviewer_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },\n  reviewee_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },\n  rating: Number,\n  comment: String\n}, { timestamps: true });\n\nmodule.exports = mongoose.model('Review', ReviewSchema);`,

  "Notification.js": `const mongoose = require('mongoose');\n\nconst NotificationSchema = new mongoose.Schema({\n  user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },\n  title: String,\n  message: String,\n  channel: { type: String, enum: ['SMS', 'IVR', 'PUSH'] },\n  is_read: { type: Boolean, default: false }\n}, { timestamps: true });\n\nmodule.exports = mongoose.model('Notification', NotificationSchema);`,

  "ContractFarmAgreement.js": `const mongoose = require('mongoose');\n\nconst ContractFarmAgreementSchema = new mongoose.Schema({\n  enterprise_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },\n  farmer_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },\n  crop_type: String,\n  agreed_price_per_kg: Number,\n  quantity_kg: Number,\n  status: { type: String, enum: ['PROPOSED', 'ACCEPTED', 'COMPLETED', 'CANCELLED'] }\n}, { timestamps: true });\n\nmodule.exports = mongoose.model('ContractFarmAgreement', ContractFarmAgreementSchema);`,

  "CollectionHub.js": `const mongoose = require('mongoose');\n\nconst CollectionHubSchema = new mongoose.Schema({\n  name: String,\n  location: {\n    lat: Number,\n    lng: Number\n  },\n  capacity_kg: Number,\n  manager_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }\n}, { timestamps: true });\n\nmodule.exports = mongoose.model('CollectionHub', CollectionHubSchema);`,

  "DeliveryVehicle.js": `const mongoose = require('mongoose');\n\nconst DeliveryVehicleSchema = new mongoose.Schema({\n  driver_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },\n  vehicle_number: String,\n  type: { type: String, enum: ['TRUCK', 'TRACTOR', 'BIKE'] },\n  capacity_kg: Number\n}, { timestamps: true });\n\nmodule.exports = mongoose.model('DeliveryVehicle', DeliveryVehicleSchema);`,

  "AntiGravityLogistics.js": `const mongoose = require('mongoose');\n\nconst AntiGravityLogisticsSchema = new mongoose.Schema({\n  drone_id: { type: String, required: true, unique: true },\n  payload_capacity: { type: Number, required: true },\n  real_time_coordinates: {\n    lat: Number,\n    lng: Number\n  },\n  flight_altitude: { type: Number, default: 400 },\n  route_path: [{\n    lat: Number,\n    lng: Number\n  }],\n  battery_efficiency: { type: Number, max: 100 },\n  cargo_weight: Number,\n  destination_hub: { type: mongoose.Schema.Types.ObjectId, ref: 'CollectionHub' },\n  mission_status: { type: String, enum: ['IDLE', 'EN_ROUTE_PICKUP', 'EN_ROUTE_DELIVERY', 'CHARGING', 'EMERGENCY_LANDING'] }\n}, { timestamps: true });\n\nmodule.exports = mongoose.model('AntiGravityLogistics', AntiGravityLogisticsSchema);`,
};

for (const [name, content] of Object.entries(models)) {
  fs.writeFileSync(path.join(__dirname, "server/models", name), content);
}

// Write Routes
const routeFiles = {
  "authRoutes.js": `const express = require('express');\nconst router = express.Router();\n\nrouter.post('/send-otp', (req, res) => { res.json({ msg: 'OTP sent' }); });\nrouter.post('/verify-otp', (req, res) => { res.json({ msg: 'OTP verified' }); });\n\nmodule.exports = router;`,

  "userRoutes.js": `const express = require('express');\nconst router = express.Router();\n\nrouter.get('/profile', (req, res) => { res.json({ user: {} }); });\nrouter.post('/verify', (req, res) => { res.json({ msg: 'User verified' }); });\n\nmodule.exports = router;`,

  "cropRoutes.js": `const express = require('express');\nconst router = express.Router();\n\nrouter.post('/add', (req, res) => { res.json({ msg: 'Crop added' }); });\nrouter.get('/list', (req, res) => { res.json({ crops: [] }); });\nrouter.get('/search', (req, res) => { res.json({ results: [] }); });\n\nmodule.exports = router;`,

  "orderRoutes.js": `const express = require('express');\nconst router = express.Router();\n\nrouter.post('/create', (req, res) => { res.json({ msg: 'Order created' }); });\nrouter.get('/history', (req, res) => { res.json({ history: [] }); });\nrouter.post('/confirm-delivery', (req, res) => { res.json({ msg: 'Delivery confirmed' }); });\n\nmodule.exports = router;`,

  "paymentRoutes.js": `const express = require('express');\nconst router = express.Router();\n\nrouter.post('/initiate', (req, res) => { res.json({ msg: 'Payment initiated' }); });\nrouter.post('/release', (req, res) => { res.json({ msg: 'Payment released' }); });\n\nmodule.exports = router;`,

  "logisticsRoutes.js": `const express = require('express');\nconst router = express.Router();\n\nrouter.get('/drones', (req, res) => { res.json({ drones: [] }); });\nrouter.post('/deploy-drone', (req, res) => { res.json({ msg: 'Drone deployed' }); });\nrouter.post('/update-flight', (req, res) => { res.json({ msg: 'Flight updated' }); });\n\nmodule.exports = router;`,

  "adminRoutes.js": `const express = require('express');\nconst router = express.Router();\n\nrouter.get('/analytics', (req, res) => { res.json({ analytics: {} }); });\nrouter.post('/resolve-dispute', (req, res) => { res.json({ msg: 'Dispute resolved' }); });\n\nmodule.exports = router;`,
};

for (const [name, content] of Object.entries(routeFiles)) {
  fs.writeFileSync(path.join(__dirname, "server/routes", name), content);
}

// Write server/app.js
const appJsContent = `require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

// Routes
app.use('/auth', require('./routes/authRoutes'));
app.use('/users', require('./routes/userRoutes'));
app.use('/crops', require('./routes/cropRoutes'));
app.use('/orders', require('./routes/orderRoutes'));
app.use('/payments', require('./routes/paymentRoutes'));
app.use('/logistics', require('./routes/logisticsRoutes'));
app.use('/admin', require('./routes/adminRoutes'));

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/agriconnect';

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => console.log(\`Server running on port \${PORT}\`));
  })
  .catch(err => console.error(err));
`;
fs.writeFileSync(path.join(__dirname, "server/app.js"), appJsContent);

console.log("Scaffolding completed successfully!");
