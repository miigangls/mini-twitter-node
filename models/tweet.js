/*=============================================
Modelo de tweet
=============================================*/

var mongoose = require('mongoose');

var tweetSchema = new mongoose.Schema({
	autor: {
		type: String,
		required: true
	},
	texto: {
		type: String,
		required: true,
		maxlength: 140
	},
	fecha: {
		type: Date,
		default: Date.now
	}
});

module.exports = mongoose.model('Tweet', tweetSchema);
