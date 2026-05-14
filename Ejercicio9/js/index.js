let puntaje = parseFloat(prompt("Ingrese su pntaje"));

if (puntaje >= 90) {
    console.log("Obtuviste una A")
}else if (puntaje >= 80 && puntaje < 90) {
    console.log("Obtuviste una B")
}else if ( puntaje >= 70 && puntaje < 80) {
    console.log("Obtuviste una C")
}else{
    console.log("Usted reprobo")
}