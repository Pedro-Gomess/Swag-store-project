import {Router} from 'express';
import admController from '../controllers/AdmController';
import loginRequired from '../middlewares/LoginRequired';
const router = new Router();

//NÃO DEVERIA EXISTIR!(EM UMA APLICAÇÃO REAL)
router.get('/',  admController.index);
// router.get('/:id', admController.show);

router.post('/', admController.store);
router.put('/', loginRequired, admController.update);
router.delete('/', loginRequired, admController.delete);

export default router;