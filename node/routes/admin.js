
var express = require('express');
var router = express.Router();

const usuariosModel = require('../models/usuariosModel');
const novedadesModel = require('../models/novedadesModel');
const secured = require('../middlewares/secured');
const cloudinary = require('cloudinary').v2;
const util = require('util');

const uploader = util.promisify(cloudinary.uploader.upload);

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
        let novedades = await novedadesModel.getNovedades();

        novedades = novedades.map(novedad => {
            if (novedad.img_id) {
                const imagen = cloudinary.image(novedad.img_id, {
                    width: 100,
                    height: 100,
                    crop: 'fill'
                });

                return {
                    ...novedad,
                    imagen
                };
            }

            return novedad;
        });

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

        let img_id = '';

        if (req.files && Object.keys(req.files).length > 0) {
            const imagen = req.files.imagen;
            const resultado = await uploader(imagen.tempFilePath);
            img_id = resultado.public_id;
        }

        await novedadesModel.insertNovedad({
            ...req.body,
            img_id
        });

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

    const novedadActual = await novedadesModel.getNovedadById(id);
    let img_id = novedadActual.img_id;
    const img_id_anterior = img_id;

if (req.body.eliminar_imagen === '1') {
    img_id = '';
}

if (req.files && req.files.imagen) {
    const imagen = req.files.imagen;
    const resultado = await uploader(imagen.tempFilePath);

    img_id = resultado.public_id;
}

        

        if (img_id_anterior && img_id_anterior !== img_id) {
    await cloudinary.uploader.destroy(img_id_anterior);
}
        

        await novedadesModel.modificarNovedad(
    { titulo, subtitulo, cuerpo, img_id },
    id
);

        res.redirect('/admin/novedades');

    } catch (error) {
        next(error);
    }
});

router.get('/novedades/eliminar/:id', secured, async function(req, res, next) {
    try {
        const novedad = await novedadesModel.getNovedadById(req.params.id);

await novedadesModel.eliminarNovedad(req.params.id);

if (novedad.img_id) {
    await cloudinary.uploader.destroy(novedad.img_id);
}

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
