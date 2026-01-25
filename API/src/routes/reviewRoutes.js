import {Router} from 'express';
import reviewController from '../controllers/ReviewController';
import LoginRequired from '../middlewares/LoginRequired';
const router = new Router();

router.post('/', LoginRequired, reviewController.store);
router.get('/', LoginRequired, reviewController.index);
router.delete('/', reviewController.delete);

export default router;