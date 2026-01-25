import {Router} from 'express';
import cartController from '../controllers/CartController';
import LoginRequired from '../middlewares/LoginRequired';
const router = new Router();

router.post('/:id', LoginRequired, cartController.store);
router.get('/',  cartController.index);
router.delete('/', cartController.delete);

export default router;