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






  
  
  



module.exports = router;
