import mongoose from 'mongoose';

const subCategorySchema = new mongoose.Schema({
  name: {
    type: String, //
    required: true,
    trim: true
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
  },
  tax: {
    type: Number, //
  },
  // --- Relationship ---
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category', // Links to the Category model
    required: true
  }
}, {
  timestamps: true
});

export const SubCategory = mongoose.model('SubCategory', subCategorySchema);