import { Router } from 'express';
import {
  createSubCategory,
  getAllSubCategories,
  getSubCategoryByIdOrName,
  getSubCategoriesByCategoryId,
  updateSubCategory
} from '../controllers/subCategory.controller.js';

const router = Router();

router.route('/')
  .post(createSubCategory) //
  .get(getAllSubCategories); //

router.route('/category/:categoryId')
  .get(getSubCategoriesByCategoryId); //

router.route('/:identifier')
  .get(getSubCategoryByIdOrName) //
  .patch(updateSubCategory); //

export default router;