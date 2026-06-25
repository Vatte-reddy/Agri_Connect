exports.createOrder = async (req, res) => { res.json({ msg: 'Order created' }); };
exports.getHistory = async (req, res) => { res.json({ history: [] }); };
exports.confirmDelivery = async (req, res) => { res.json({ msg: 'Delivery confirmed' }); };