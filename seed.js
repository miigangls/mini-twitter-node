/*=============================================
Datos de ejemplo para el mini twitter
Uso: node seed.js
=============================================*/

var mongoose = require('mongoose');
var Tweet = require('./models/tweet');

var mongoUrl = process.env.MONGO_URL || 'mongodb://localhost/minitwitter';

var tweets = [
	{
		autor: 'miguel',
		texto: 'Estrenando mi mini twitter hecho con Node.js y MongoDB',
		fecha: new Date('2015-09-19T11:00:00')
	},
	{
		autor: 'miguel',
		texto: 'Mongoose facilita mucho los modelos, nada que ver con el SQL de siempre',
		fecha: new Date('2015-09-19T11:05:00')
	},
	{
		autor: 'andres',
		texto: 'Primera vez que uso una base de datos NoSQL, me gusta',
		fecha: new Date('2015-09-20T15:30:00')
	},
	{
		autor: 'camila',
		texto: '140 caracteres como el twitter de verdad, buen detalle',
		fecha: new Date('2015-09-20T16:12:00')
	},
	{
		autor: 'miguel',
		texto: 'Proximo paso: login de usuarios y followers',
		fecha: new Date('2015-09-26T10:20:00')
	}
];

mongoose.connect(mongoUrl, function(err){

	if(err){
		console.error('Error conectando a MongoDB: ' + err.message);
		process.exit(1);
	}

	Tweet.remove({}, function(err){

		if(err){
			console.error('Error limpiando la coleccion: ' + err.message);
			process.exit(1);
		}

		Tweet.create(tweets, function(err){

			if(err){
				console.error('Error insertando los tweets: ' + err.message);
				process.exit(1);
			}

			console.log('Listo: ' + tweets.length + ' tweets de ejemplo insertados');
			process.exit(0);

		});

	});

});
