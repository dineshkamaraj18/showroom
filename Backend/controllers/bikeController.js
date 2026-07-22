const Bike = require('../models/Bike');

const bikeController = {
  async getAll(req, res) {
    const bikes = await Bike.find().populate('showroomId');
    res.json(bikes);
  },

  async getById(req, res) {
    const bike = await Bike.findById(req.params.id).populate('showroomId');
    if (!bike) return res.status(404).json({ message: 'Bike not found' });
    res.json(bike);
  },

  async create(req, res) {
    const created = await Bike.create(req.body);
    const bike = await Bike.findById(created._id).populate('showroomId');
    res.status(201).json(bike);
  },

  async update(req, res) {
    const updated = await Bike.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    }).populate('showroomId');

    if (!updated) return res.status(404).json({ message: 'Bike not found' });
    res.json(updated);
  },

  async remove(req, res) {
    const deleted = await Bike.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Bike not found' });
    res.json({ message: 'Bike deleted' });
  }
};

module.exports = bikeController;

