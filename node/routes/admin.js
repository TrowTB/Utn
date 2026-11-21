
var express = require('express');
var router = express.Router();

const usuariosModel = require('../models/usuariosModel');
const secured = require('../middlewares/secured');

// Mostrar formulario de login
router.get('/login', function(req, res, next) {
    res.render('admin/login');
});

// Procesar login
router.post('/login', async function(req, res, next) {
    try {
        const usuario = await usuariosModel.getUsuario(
            req.body.usuario,
            req.body.password
        );

        if (usuario) {
            req.session.id_usuario = usuario.id;
            req.session.nombre = usuario.usuario;

            res.redirect('/admin/novedades');
        } else {
            res.render('admin/login', {
                error: 'Usuario o contraseña incorrectos'
            });
        }
    } catch (error) {
        next(error);
    }
});

// Panel privado
router.get('/novedades', secured, function(req, res, next) {
    res.render('admin/novedades', {
        nombre: req.session.nombre
    });
});

// Cerrar sesión
router.get('/logout', function(req, res, next) {
    req.session.destroy(function(error) {
        if (error) {
            return next(error);
        }

        res.redirect('/admin/login');
    });
});

module.exports = router;
