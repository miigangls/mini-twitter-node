/*=============================================
Servidor del mini twitter
=============================================*/

var express = require('express');
var bodyParser = require('body-parser');
var mongoose = require('mongoose');

var tweets = require('./routes/tweets');

var app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use(express.static('public'));

app.use('/api/tweets', tweets);

// Conexión a MongoDB
var mongoUrl = process.env.MONGO_URL || 'mongodb://localhost/minitwitter';

mongoose.connect(mongoUrl, function(err){

	if(err){
		console.error('Error conectando a MongoDB: ' + err.message);
		process.exit(1);
	}

	console.log('Conectado a MongoDB en ' + mongoUrl);

	var puerto = process.env.PORT || 3000;

	app.listen(puerto, function(){
		console.log('Mini twitter corriendo en el puerto ' + puerto);
	});

});
