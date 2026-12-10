
var express = require('express');
var router = express.Router();

const usuariosModel = require('../models/usuariosModel');
const novedadesModel = require('../models/novedadesModel');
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
router.get('/novedades', secured, async function(req, res, next) {
    try {
        const novedades = await novedadesModel.getNovedades();

        res.render('admin/novedades', {
            nombre: req.session.nombre,
            novedades: novedades
        });

    } catch (error) {
        next(error);
    }
});

// Mostrar formulario para agregar novedades
router.get('/novedades/agregar', secured, function(req, res, next) {
    res.render('admin/agregar');
});

router.post('/novedades/agregar', secured, async function(req, res, next) {
    try {
        if (!req.body.titulo || !req.body.subtitulo || !req.body.cuerpo) {
            return res.render('admin/agregar', {
                error: 'Todos los campos son obligatorios'
            });
        }

        await novedadesModel.insertNovedad(req.body);

        res.redirect('/admin/novedades');

    } catch (error) {
        res.render('admin/agregar', {
            error: 'No se pudo guardar la novedad'
        });
    }
});

router.get('/novedades/modificar/:id', secured, async function(req, res, next) {
    try {
        const novedad = await novedadesModel.getNovedadById(req.params.id);

        res.render('admin/modificar', {
            novedad
        });

    } catch (error) {
        next(error);
    }
});

router.post('/novedades/modificar', secured, async function(req, res, next) {
    try {
        const { titulo, subtitulo, cuerpo, id } = req.body;

        if (!titulo || !subtitulo || !cuerpo) {
            const novedad = await novedadesModel.getNovedadById(id);

            return res.render('admin/modificar', {
                novedad,
                error: 'Todos los campos son obligatorios'
            });
        }

        await novedadesModel.modificarNovedad(
            { titulo, subtitulo, cuerpo },
            id
        );

        res.redirect('/admin/novedades');

    } catch (error) {
        next(error);
    }
});

router.get('/novedades/eliminar/:id', secured, async function(req, res, next) {
    try {
        await novedadesModel.eliminarNovedad(req.params.id);

        res.redirect('/admin/novedades');

    } catch (error) {
        next(error);
    }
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
