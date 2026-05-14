let edad = parseFloat(prompt("Ingrese su edad"));
let permiso = Boolean(prompt("Tiene permiso?"));

if (edad > 18 && permiso == true) {
    console.log("Puede entrar")
}else{
    console.log("No puede entrar")
}