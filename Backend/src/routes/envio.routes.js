import { Router } from 'express';

const router = Router();

router.post('/envio', (req, res) => {
    const nombre = req.body.nombre;
    const edad = req.body.edad;

    res.json({
        mensaje: 'Eres ' + nombre + ' y tienes ' + edad + ' años.'
    });
});

export default router;
