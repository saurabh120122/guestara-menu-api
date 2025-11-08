import mongoose from 'mongoose';

const itemSchema = new mongoose.Schema({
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
  baseAmount: {
    type: Number, //
    required: true
  },
  discount: {
    type: Number, //
    default: 0
  },
  totalAmount: {
    type: Number // (Base - Discount)
  },
  // --- Relationships ---
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    required: true
  },
  subCategory: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'SubCategory',
    default: null // Optional
  }
}, {
  timestamps: true
});

// Mongoose hook to calculate totalAmount before saving
// This will run on create() and save()
itemSchema.pre('save', function(next) {
  this.totalAmount = this.baseAmount - this.discount; //
  next();
});

// Hook for findOneAndUpdate (used in our PATCH/edit)
// This is necessary because 'save' hooks don't run on 'update' queries
itemSchema.pre('findOneAndUpdate', function(next) {
  const update = this.getUpdate();
  if (update.$set) {
    const { baseAmount, discount } = update.$set;
    // If either baseAmount or discount is being set, we need to
    // re-calculate totalAmount. But we might not have both.
    // This logic is tricky. A better way is to fetch, update, and save
    // in the controller. I will adjust the controller instead.
    
    // For simplicity, I am removing this hook and handling logic
    // in the controller's updateItem function.
  }
  next();
});

export const Item = mongoose.model('Item', itemSchema);