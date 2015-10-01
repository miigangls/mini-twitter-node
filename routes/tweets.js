/*=============================================
Rutas de los tweets
=============================================*/

var express = require('express');
var router = express.Router();

var Tweet = require('../models/tweet');

// Timeline: últimos 50 tweets
router.get('/', function(req, res){

	Tweet.find().sort({ fecha: -1 }).limit(50).exec(function(err, tweets){

		if(err){
			return res.status(500).json({ error: err.message });
		}

		res.json(tweets);

	});

});

// Publicar un tweet
router.post('/', function(req, res){

	if(!req.body.texto || req.body.texto.trim() === ''){
		return res.status(400).json({ error: 'El tweet no puede estar vacío' });
	}

	var tweet = new Tweet({
		autor: req.body.autor,
		texto: req.body.texto.trim()
	});

	tweet.save(function(err){

		if(err){
			return res.status(400).json({ error: err.message });
		}

		res.status(201).json(tweet);

	});

});

// Eliminar un tweet
router.delete('/:id', function(req, res){

	Tweet.remove({ _id: req.params.id }, function(err){

		if(err){
			return res.status(500).json({ error: err.message });
		}

		res.json({ mensaje: 'Tweet eliminado' });

	});

});

module.exports = router;
