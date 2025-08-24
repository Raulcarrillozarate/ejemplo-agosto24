function consola() {
    console.log("Hola Campistas desde la consola");
}

function mostrarnombre(nombre1){
    console.log(`Hola  ${nombre1} eres genial`);
}

function leerdatos(){
  let datos = prompt("Por favor ingrese una ciudad de Colombia");
  alert("Bienvenidos a " + datos + " te esperabamos");

}

function saludar(nombre,edad){
    alert("Hola mi nombre es: " + nombre + " y tengo " + edad + " años");
}

function sumar(a,b,c){
   var x = a+b+c;
   alert("la suma de los tres numeros es: "+ x);
}

function areatriangulo(base,altura){
    let area = (base * altura)/2;
    alert( "el area del triangulo es: "+area);
}