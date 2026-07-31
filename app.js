const data = null;

const xhr = new XMLHttpRequest();
xhr.withCredentials = true;

xhr.addEventListener('readystatechange', function () {
	if (this.readyState === this.DONE) {
		console.log(this.responseText);
	}
});

xhr.open('GET', 'https://weather1060.p.rapidapi.com/');
xhr.setRequestHeader('x-rapidapi-key', 'f1cce20494mshed587bff3feb655p113af1jsnab54d9d7444d');
xhr.setRequestHeader('x-rapidapi-host', 'weather1060.p.rapidapi.com');
xhr.setRequestHeader('Content-Type', 'application/json');

xhr.send(data);