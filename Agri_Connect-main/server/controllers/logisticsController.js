exports.getDrones = async (req, res) => { res.json({ drones: [] }); };
exports.deployDrone = async (req, res) => { res.json({ msg: 'Drone deployed' }); };
exports.updateFlight = async (req, res) => { res.json({ msg: 'Flight updated' }); };