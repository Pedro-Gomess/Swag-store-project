import {Router} from 'express';
import adressController from '../controllers/AdressController';
import loginRequired from '../middlewares/LoginRequired';
const router = new Router();

//NÃO DEVERIA EXISTIR!(EM UMA APLICAÇÃO REAL)
router.get('/',  loginRequired, adressController.index);
// router.get('/:id', adressController.show);

router.post('/', loginRequired, adressController.store);
// router.put('/', loginRequired, adressController.update);
// router.delete('/', loginRequired, adressController.delete);

export default router;