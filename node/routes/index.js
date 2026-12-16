var express = require('express');
var router = express.Router();
const db = require('../bd');

const novedadesModel = require('../models/novedadesModel');
const cloudinary = require('cloudinary').v2;

/* GET home page. */
router.get('/', async function(req, res, next) {
  try {
    let novedades = await novedadesModel.getNovedades();

    novedades = novedades.map(novedad => {
      if (novedad.img_id) {
        return {
          ...novedad,
          imagen: cloudinary.url(novedad.img_id)
        };
      }

      return novedad;
    });

    res.render('index', {
      title: 'BEER X',
      novedades: novedades,
      enviado: req.query.enviado === '1'
    });

  } catch (error) {
    next(error);
  }
});
router.get('/perifericos', function(req, res){
  res.send("Perifericos");
})
router.get('/placas-de-video', function(req,res){
  res.send("Placas de video");
})
router.get('/procesadores', function(req, res){
  res.send("Procesadores");
})
router.get('/memorias-ram', function(req, res){
  res.send("Memorias ram");
})
router.get('/almacenamiento', function(req, res){
  res.send("Almacenamiento");
})
router.get('/fuentes', function(req, res){
  res.send("Fuentes de poder");
})
router.get('/session', function(req, res) {
  req.session.nombre = 'Brandon';
  req.session.apellido = 'Henriquez';
  req.session.edad = 21;

  res.send('Sesión guardada');
});

router.get('/mostrar-session', function(req, res) {
  res.send(`Hola ${req.session.nombre} ${req.session.apellido} ${req.session.edad}`);
});

router.get('/empleados', async function(req, res, next) {
  try {
    const empleados = await db.query('SELECT * FROM empleados');

    res.json(empleados);

  } catch (error) {
    next(error);
  }
});
  
  
  



module.exports = router;
