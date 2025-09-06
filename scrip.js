/*
let factorial = function(n) {
    if(n == 0) || (n == 1)
        return 1;
    else 
        return(n * factorial (n-1));
}
console.log(factorial(5));
*/

function factorial(n){
    let res = 1;
    if(n == 0 || n == 1){
        res = 1;
    }else{
        res = n * factorial(n-1);
    }
    resturn res;
}
document.writeln("El factorial de "+n+"! es: "+factorial(n));

function contar(n){
    if(n == 0)resturn
    document.writeln(n);
    contar(n-1)
}
contar(10);