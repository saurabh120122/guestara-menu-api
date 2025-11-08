import { Router } from 'express';
import {
  createItem,
  getAllItems,
  getItemByIdOrName,
  getItemsByCategoryId,
  getItemsBySubCategoryId,
  searchItemByName,
  updateItem
} from '../controllers/item.controller.js';

const router = Router();

router.route('/')
  .post(createItem) //
  .get(getAllItems); //

router.route('/search')
  .get(searchItemByName); //

router.route('/category/:categoryId')
  .get(getItemsByCategoryId); //

router.route('/subcategory/:subCategoryId')
  .get(getItemsBySubCategoryId); //

router.route('/:identifier')
  .get(getItemByIdOrName) //
  .patch(updateItem); //

export default router;