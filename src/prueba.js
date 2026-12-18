const numeros = [5, 2, 0, 8, 6]
const numerosOrdenados = [0, 2, 5, 6, 8]
const texto = ["hola","chao","qbo"] 
let n1 = 4;
let n2 = 1;

function mostar(numeros) {
  let i = 0;
  const mostra = []
  for (const n of numeros) {
    mostra.push({puesto: i ,atributo: n})
    i += 1;
  }
  return mostra;
}

function sumar (numeros,total){
    for (const numero of numeros) {
        total += numero
    }
    return total
}

const suma = (n1,n2,total) => total=n1 + n2 


console.log(sumar(numeros,0));
//console.log(sumar(n1,n2));
//console.log(mostar(numeros));
