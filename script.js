function clicar() {
    const text = document.querySelector('.form');
    const span = document.querySelector('.meiocima');

    span.innerHTML +=  text.value + '<br>' + "<br>";

    text.value = ""
}