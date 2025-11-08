import { Router } from 'express';
import {
  createCategory,
  getAllCategories,
  getCategoryByIdOrName,
  updateCategory
} from '../controllers/category.controller.js';

const router = Router();

router.route('/')
  .post(createCategory) //
  .get(getAllCategories); //

router.route('/:identifier')
  .get(getCategoryByIdOrName) //
  .patch(updateCategory); //

export default router;