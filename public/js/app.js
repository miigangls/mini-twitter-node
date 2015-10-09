/*=============================================
Cliente del mini twitter
=============================================*/

// Pregunta el nombre una vez y lo guarda en el navegador
var autor = localStorage.getItem('autor');

if(!autor){

	autor = prompt('¿Cuál es tu nombre?') || 'Anónimo';
	localStorage.setItem('autor', autor);

}

$('#quien').text('@' + autor);

// Carga el timeline
function cargar(){

	$.getJSON('/api/tweets', function(tweets){

		$('#total-tweets').text(tweets.length);

		var lista = $('#timeline');
		lista.empty();

		tweets.forEach(function(tweet){

			var fecha = new Date(tweet.fecha);
			var hora = fecha.toLocaleDateString() + ' ' + fecha.toLocaleTimeString();

			var iniciales = tweet.autor.substring(0, 2).toUpperCase();

			var item = $('<li class="list-group-item">').append(
				$('<div class="media">').append(
					$('<div class="media-left">').append(
						$('<span class="avatar">').text(iniciales)
					),
					$('<div class="media-body">').append(
						$('<div>').append(
							$('<strong>').text('@' + tweet.autor + ' '),
							$('<small class="text-muted">').text(hora)
						),
						$('<p class="texto-tweet">').text(tweet.texto)
					)
				)
			);

			// Solo deja borrar los tweets propios
			if(tweet.autor === autor){

				item.append(
					$('<button class="btn btn-danger btn-xs">')
						.text('Borrar')
						.on('click', function(){
							$.ajax({
								url: '/api/tweets/' + tweet._id,
								method: 'DELETE',
								success: cargar
							});
						})
				);

			}

			lista.append(item);

		});

	});

}

cargar();

// Contador de caracteres
$('#texto').on('input', function(){
	$('#contador').text(140 - $(this).val().length);
});

// Publicar
$('#publicar').on('click', function(){

	var texto = $.trim($('#texto').val());

	if(texto === ''){
		return;
	}

	$.ajax({
		url: '/api/tweets',
		method: 'POST',
		contentType: 'application/json',
		data: JSON.stringify({ autor: autor, texto: texto }),
		success: function(){

			$('#texto').val('');
			$('#contador').text(140);
			cargar();

		}
	});

});
