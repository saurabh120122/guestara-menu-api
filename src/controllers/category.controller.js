import { Category } from '../models/category.model.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiError } from '../utils/ApiError.js';
import { ApiResponse } from '../utils/ApiResponse.js';

// CREATE
const createCategory = asyncHandler(async (req, res) => {
  const { name, image, description, taxApplicability, tax, taxType } = req.body; //

  if (!name || !image) {
    throw new ApiError(400, "Name and Image are required");
  }

  const existingCategory = await Category.findOne({ name });
  if (existingCategory) {
    throw new ApiError(409, "Category with this name already exists");
  }

  const category = await Category.create({
    name,
    image,
    description,
    taxApplicability,
    tax,
    taxType
  }); //

  return res.status(201).json(
    new ApiResponse(201, category, "Category created successfully")
  );
});

// GET ALL
const getAllCategories = asyncHandler(async (req, res) => {
  const categories = await Category.find({}); //
  return res.status(200).json(
    new ApiResponse(200, categories, "Categories retrieved successfully")
  );
});

// GET BY ID (or name, as requested)
const getCategoryByIdOrName = asyncHandler(async (req, res) => {
  const { identifier } = req.params;
  
  let category;
  // Check if identifier is a valid MongoDB ObjectId
  if (identifier.match(/^[0-9a-fA-F]{24}$/)) {
    category = await Category.findById(identifier);
  }
  
  // If not found by ID, try searching by name
  if (!category) {
    category = await Category.findOne({ name: identifier });
  }

  if (!category) {
    throw new ApiError(404, "Category not found");
  }

  return res.status(200).json(
    new ApiResponse(200, category, "Category retrieved successfully")
  );
});

// EDIT
const updateCategory = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const updateData = req.body;

  const category = await Category.findByIdAndUpdate(
    id,
    { $set: updateData },
    { new: true, runValidators: true } //
  );

  if (!category) {
    throw new ApiError(404, "Category not found");
  }

  return res.status(200).json(
    new ApiResponse(200, category, "Category updated successfully")
  );
});

export { 
  createCategory, 
  getAllCategories, 
  getCategoryByIdOrName, 
  updateCategory 
};