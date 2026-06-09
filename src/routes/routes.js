import { Router } from 'express';
import Controller from '../controllers/controller.js';

const router = Router();

router.get('/', Controller.listar);
router.get('/:id', Controller.buscar);
router.post('/', Controller.criar);
router.put('/:id', Controller.atualizar);
router.delete('/:id', Controller.deletar);

export default router;