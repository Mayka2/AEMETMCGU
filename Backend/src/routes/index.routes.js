import { Router } from 'express';

const router = Router();

router.get('/', (req, res) => {
    res.json({
        mensaje: 'Hola Mundo'
    });
});

export default router;
