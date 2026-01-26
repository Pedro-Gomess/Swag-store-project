import {Router} from 'express';
import cartController from '../controllers/CartController';
import LoginRequired from '../middlewares/LoginRequired';
const router = new Router();
//REMENBER TO PUT THIS ROTE ON PRODUCT ROUTES
router.post('/:id', LoginRequired, cartController.store);
router.get('/', LoginRequired, cartController.index);
router.delete('/', cartController.delete);

export default router;