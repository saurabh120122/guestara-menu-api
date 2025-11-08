import { Router } from 'express';
import categoryRouter from './category.routes.js';
import subCategoryRouter from './subCategory.routes.js';
import itemRouter from './item.routes.js';

const router = Router();

router.use('/categories', categoryRouter);
router.use('/subcategories', subCategoryRouter);
router.use('/items', itemRouter);

export default router;