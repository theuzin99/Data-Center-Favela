function calcularPUE(){
const energia=parseFloat(document.getElementById('energia').value);
const ti=parseFloat(document.getElementById('ti').value);

if(!energia || !ti){
alert('Preencha todos os campos');
return;
}

const pue=energia/ti;

document.getElementById('resultado').innerHTML=
`PUE estimado: ${pue.toFixed(2)}`;
}
