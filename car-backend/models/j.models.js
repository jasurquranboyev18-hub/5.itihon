const mongoose = require("mongoose");

const carSchema = new mongoose.Schema({
  brandId: {
    type: String,
    required: true
  },

  modelName: {
    type: String,
    required: true
  },

  description: {
    type: String,
    required: true
  },

  color: {
    type: String,
    required: true
  },

  motor: {
    type: String,
    required: true
  },

  gearbox: {
    type: String,
    required: true 
  },

  tinting: {
    type: Boolean,
    required: true
  },

  year: {
    type: Number,
    required: true
  },

  distance: {
    type: String,
    required: true
  },

  price: {
    type: Number,
    required: true
  },

  images: {
    interior: {
      type: String,
      required: true
    },
    exterior: {
      type: String,
      required: true
    },
    model: {
      type: String,
      required: true
    }
  },

  interior360: {
    type: String 
  }

}, { timestamps: true });

module.exports = mongoose.model("Car", carSchema);
