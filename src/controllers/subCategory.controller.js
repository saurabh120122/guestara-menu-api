import { SubCategory } from '../models/subCategory.model.js';
import { Category } from '../models/category.model.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiError } from '../utils/ApiError.js';
import { ApiResponse } from '../utils/ApiResponse.js';

// CREATE
const createSubCategory = asyncHandler(async (req, res) => {
  const { name, image, description, categoryId } = req.body; //
  
  if (!name || !image || !categoryId) {
    throw new ApiError(400, "Name, Image, and Category ID are required");
  }

  const parentCategory = await Category.findById(categoryId);
  if (!parentCategory) {
    throw new ApiError(404, "Parent Category not found");
  }

  // Handle tax default
  // Use provided tax or default to parent category's tax [cite: 44]
  const taxApplicability = req.body.taxApplicability ?? parentCategory.taxApplicability;
  const tax = req.body.tax ?? parentCategory.tax;

  const subCategory = await SubCategory.create({
    name,
    image,
    description,
    category: categoryId,
    taxApplicability,
    tax
  });

  return res.status(201).json(
    new ApiResponse(201, subCategory, "Sub-Category created successfully")
  );
});

// GET ALL
const getAllSubCategories = asyncHandler(async (req, res) => {
  const subCategories = await SubCategory.find({}).populate('category', 'name'); //
  return res.status(200).json(
    new ApiResponse(200, subCategories, "All Sub-Categories retrieved")
  );
});

// GET BY ID (or name)
const getSubCategoryByIdOrName = asyncHandler(async (req, res) => {
  const { identifier } = req.params;
  
  let subCategory;
  if (identifier.match(/^[0-9a-fA-F]{24}$/)) {
    subCategory = await SubCategory.findById(identifier).populate('category', 'name');
  } else {
    subCategory = await SubCategory.findOne({ name: identifier }).populate('category', 'name');
  }

  if (!subCategory) {
    throw new ApiError(404, "Sub-Category not found");
  }

  return res.status(200).json(
    new ApiResponse(200, subCategory, "Sub-Category retrieved successfully")
  );
});

// GET BY CATEGORY
const getSubCategoriesByCategoryId = asyncHandler(async (req, res) => {
  const { categoryId } = req.params;
  
  const subCategories = await SubCategory.find({ category: categoryId }); //
  
  return res.status(200).json(
    new ApiResponse(200, subCategories, "Sub-Categories for category retrieved")
  );
});

// EDIT
const updateSubCategory = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const updateData = req.body;

  const subCategory = await SubCategory.findByIdAndUpdate(
    id,
    { $set: updateData },
    { new: true, runValidators: true } //
  );

  if (!subCategory) {
    throw new ApiError(404, "Sub-Category not found");
  }

  return res.status(200).json(
    new ApiResponse(200, subCategory, "Sub-Category updated successfully")
  );
});

export {
  createSubCategory,
  getAllSubCategories,
  getSubCategoryByIdOrName,
  getSubCategoriesByCategoryId,
  updateSubCategory
};