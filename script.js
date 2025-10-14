
var weight = document.getElementById("weight");
console.log("weight es de tipo: " + typeof(weight));
var height = document.getElementById("height");
console.log("height es de tipo: " + typeof(height));
var btn = document.getElementById("btn");
var parrafoResultado = document.getElementById("IMC");
btn.addEventListener("click", (e) => {
    e.preventDefault();
    var w = parseFloat(weight.value);
    console.log("w es de tipo: " + typeof(w));
    console.log("w es: " + w);
    var h = parseFloat(height.value);
    console.log("h es de tipo: " + typeof(h));
    console.log("h es: " + h);
    var imc = (w/(h*h));
    console.log("imc es de tipo: " + typeof(imc));
    console.log("imc es: " + imc);
    parrafoResultado.textContent = imc;
    document.getElementById("p-weight").innerHTML = w;
    document.getElementById("p-height").innerHTML = h;
});