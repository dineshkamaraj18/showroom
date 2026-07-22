const Showroom = require('../models/Showroom');
const Bike = require('../models/Bike');

const showroomController = {
  async getAll(req, res) {
    const showrooms = await Showroom.find();
    res.json(showrooms);
  },

  async getById(req, res) {
    const showroom = await Showroom.findById(req.params.id);
    if (!showroom) return res.status(404).json({ message: 'Showroom not found' });
    res.json(showroom);
  },

  async create(req, res) {
    const created = await Showroom.create(req.body);
    res.status(201).json(created);
  },

  async update(req, res) {
    const updated = await Showroom.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    if (!updated) return res.status(404).json({ message: 'Showroom not found' });
    res.json(updated);
  },

  async remove(req, res) {
    const deleted = await Showroom.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Showroom not found' });

    // Optional cleanup: remove bikes belonging to this showroom.
    await Bike.deleteMany({ showroomId: req.params.id });

    res.json({ message: 'Showroom deleted' });
  }
};

module.exports = showroomController;

