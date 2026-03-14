const list = document.querySelectorAll('.list');

function activeLink() {
    list.forEach((item) =>
        item.classList.remove('active')
    );
    this.classList.add('active');
}

list.forEach((item) =>
    item.addEventListener('click', activeLink)
);

var peso = document.getElementById('peso');
var kg = document.getElementById('kg');
var tara = document.getElementById('tara');
var a = "R$ 20 "
peso.innerHTML= a;
kg.innerHTML= a;
tara.innerHTML= a;