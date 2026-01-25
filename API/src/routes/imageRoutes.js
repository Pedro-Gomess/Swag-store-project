import {Router} from 'express';
import imageController from '../controllers/ImageControllers';
import loginRequired from '../middlewares/LoginRequired';
const router = new Router();

router.post('/', loginRequired, imageController.store);

export default router;