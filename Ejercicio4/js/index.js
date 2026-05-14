let num1 = parseFloat(prompt("Ingrese el primer numero"));
let  num2 = parseFloat(prompt("Ingrese el segundo numero"));

if (num1 > num2) {
    console.log("El numero " + num1 + " es mayor")
}else if (num2 > num1) {
    console.log("El numero " + num2 + " es mayor")
}else{
    console.log("Ambos numeros son iguales")
}