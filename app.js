var xhr = new XMLHttpRequest();

xhr.open('GET', 'https://jsonplaceholder.typicode.com/todos/1', true);

xhr.onreadystatechange = function() {
    if (xhr.readyState === 4 && xhr.status === 200) {
        var resposta = JSON.parse(xhr.responseText);
        console.log("Resposta da API:", resposta);
        document.getElementById('resultado').innerText = "Titulo recebido: " + resposta.title;
    }
}

xhr.send();