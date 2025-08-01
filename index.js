function somar(){
  const n1 = Number(document.getElementById("num1").value);
  const n2 = Number(document.getElementById("num2").value);

  const soma = n1 + n2;

  document.getElementById("Resultado").textContent = "A soma é: " + soma;
}
function sub(){
    const n1 = Number(document.getElementById("num1").value);
    const n2 = Number(document.getElementById("num2").value);
  
    const subt = n1 - n2;
  
    document.getElementById("Resultado").textContent = "A subtração é: " + subt;
}
function mult(){
    const n1 = Number(document.getElementById("num1").value);
    const n2 = Number(document.getElementById("num2").value);
  
    const multi = n1 * n2;
  
    document.getElementById("Resultado").textContent = "A multiplicação é: " + multi;
}
function divi(){
    const n1 = Number(document.getElementById("num1").value);
    const n2 = Number(document.getElementById("num2").value);
  
    const div = n1 / n2;
  
    document.getElementById("Resultado").textContent = "A divisão é: " + div;
}