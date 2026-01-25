import {Router} from 'express';
import product from '../controllers/ProductController';

const router = new Router();
//ROTAS DESTA APLICAÇÂO
router.get('/', product.index);
router.get('/:product', product.show);

//ROTAS APLICAÇÃO ADM
router.post('/', product.store);
// router.put('/:product_id', product.update);
router.delete('/:product_id', product.delete);

export default router;