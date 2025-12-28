import {Router} from 'express';
import product from '../controllers/ProductController';

const router = new Router();

router.get('/', product.index);
router.get('/:id', product.show);
router.post('/', product.store);
router.put('/:id', product.update);
router.delete('/:id', product.delete);

export default router;