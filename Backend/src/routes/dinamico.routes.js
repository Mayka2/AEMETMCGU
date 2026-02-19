import { Router } from 'express';

const router = Router();

router.get('/dinamico/:param', (req, res) => {
    const parametro = req.params.param;
    res.json({
        param: parametro
    });
});

export default router;
