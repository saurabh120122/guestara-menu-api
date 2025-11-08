import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema({
  name: {
    type: String, //
    required: true,
    trim: true,
    unique: true
  },
  image: {
    type: String, // URL
    required: true
  },
  description: {
    type: String, //
    trim: true
  },
  taxApplicability: {
    type: Boolean, //
    default: false
  },
  tax: {
    type: Number, //
    default: 0
  },
  taxType: {
    type: String, //
  }
}, {
  timestamps: true
});

export const Category = mongoose.model('Category', categorySchema);