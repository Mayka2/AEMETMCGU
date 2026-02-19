import { Router } from 'express';

const router = Router();

router.get('/parametro', (req, res) => {
    const parametro = req.query.param1;
    res.json({
        param1: parametro
    });
});

export default router;
