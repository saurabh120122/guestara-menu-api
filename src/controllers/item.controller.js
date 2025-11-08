import { Item } from '../models/item.model.js';
import { Category } from '../models/category.model.js';
import { SubCategory } from '../models/subCategory.model.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiError } from '../utils/ApiError.js';
import { ApiResponse } from '../utils/ApiResponse.js';

// CREATE
const createItem = asyncHandler(async (req, res) => {
  const { 
    name, image, description, baseAmount, discount,
    categoryId, subCategoryId 
  } = req.body; //

  if (!name || !image || !baseAmount || !categoryId) {
    throw new ApiError(400, "Name, Image, Base Amount, and Category ID are required");
  }

  // --- Tax Inheritance Logic ---
  let parentTax = { taxApplicability: false, tax: 0 };

  if (subCategoryId) {
    // If sub-category is provided, find it
    const subCategory = await SubCategory.findById(subCategoryId);
    if (!subCategory) {
      throw new ApiError(404, "Sub-Category not found");
    }
    // Check if sub-category belongs to the provided category
    if (subCategory.category.toString() !== categoryId) {
      throw new ApiError(400, "Sub-Category does not belong to the provided Category");
    }
    parentTax = subCategory;
  } else {
    // If no sub-category, use the main category for tax
    const category = await Category.findById(categoryId);
    if (!category) {
      throw new ApiError(404, "Category not found");
    }
    parentTax = category;
  }
  
  const taxApplicability = req.body.taxApplicability ?? parentTax.taxApplicability;
  const tax = req.body.tax ?? parentTax.tax;
  // totalAmount will be calculated by the 'pre-save' hook

  const item = await Item.create({
    name,
    image,
    description,
    taxApplicability,
    tax,
    baseAmount,
    discount: discount || 0,
    category: categoryId,
    subCategory: subCategoryId || null
  });

  return res.status(201).json(
    new ApiResponse(201, item, "Item created successfully")
  );
});

// GET ALL
const getAllItems = asyncHandler(async (req, res) => {
  const items = await Item.find({})
    .populate('category', 'name')
    .populate('subCategory', 'name'); //
  return res.status(200).json(
    new ApiResponse(200, items, "All items retrieved")
  );
});

// GET BY ID (or name)
const getItemByIdOrName = asyncHandler(async (req, res) => {
  const { identifier } = req.params;

  let item;
  if (identifier.match(/^[0-9a-fA-F]{24}$/)) {
    item = await Item.findById(identifier);
  } else {
    item = await Item.findOne({ name: identifier });
  }

  if (!item) {
    throw new ApiError(404, "Item not found");
  }

  return res.status(200).json(
    new ApiResponse(200, item, "Item retrieved successfully")
  );
});

// GET BY CATEGORY
const getItemsByCategoryId = asyncHandler(async (req, res) => {
  const { categoryId } = req.params;
  const items = await Item.find({ category: categoryId }); //
  return res.status(200).json(
    new ApiResponse(200, items, "Items for category retrieved")
  );
});

// GET BY SUB-CATEGORY
const getItemsBySubCategoryId = asyncHandler(async (req, res) => {
  const { subCategoryId } = req.params;
  const items = await Item.find({ subCategory: subCategoryId }); //
  return res.status(200).json(
    new ApiResponse(200, items, "Items for sub-category retrieved")
  );
});

// SEARCH BY NAME
const searchItemByName = asyncHandler(async (req, res) => {
  const { name } = req.query;
  if (!name) {
    throw new ApiError(400, "Name query parameter is required for search");
  }

  const items = await Item.find({ 
    name: { $regex: name, $options: 'i' } // Case-insensitive regex search
  }); //

  return res.status(200).json(
    new ApiResponse(200, items, "Search results")
  );
});

// EDIT
const updateItem = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const updateData = req.body;

  // We must fetch and save to trigger the 'pre-save' hook for totalAmount
  const item = await Item.findById(id);
  if (!item) {
    throw new ApiError(404, "Item not found");
  }

  // Update fields
  Object.assign(item, updateData);

  // The 'pre-save' hook will recalculate totalAmount
  const updatedItem = await item.save();

  return res.status(200).json(
    new ApiResponse(200, updatedItem, "Item updated successfully")
  );
});

export {
  createItem,
  getAllItems,
  getItemByIdOrName,
  getItemsByCategoryId,
  getItemsBySubCategoryId,
  searchItemByName,
  updateItem
};