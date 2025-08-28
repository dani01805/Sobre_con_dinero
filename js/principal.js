import Cl_sobre from "./Cl_sobre.js";
import Cl_proceso from "./Cl_proceso.js";
  
let sobre1 = new Cl_sobre(10,5);
let sobre2 = new Cl_sobre(20,2);
let sobre3 = new Cl_sobre(100,4);
let sobre4 = new Cl_sobre(50,3);

let proceso = new Cl_proceso();
proceso.procesarSobre(sobre1);
proceso.procesarSobre(sobre2);
proceso.procesarSobre(sobre3);
proceso.procesarSobre(sobre4);

let salida = document.getElementById("salida");
let mostrarSobre = (sobre) => {
  return `
  <tr>
  <td>${sobre.valor}</td>
  <td>${sobre.cantidad}</td>
  <td>${sobre.totalSobre()}</td>
  </tr>
  `
}
salida.innerHTML=`
<table>
<tr>
<h2>sobre con dinero</h2> 
<th> valor del billete</th>
<th> cantidad de billetes</th> 
<th>total en cada sobre </th>
</tr>
${mostrarSobre(sobre1)}
${mostrarSobre(sobre2)}
${mostrarSobre(sobre3)}
${mostrarSobre(sobre4)}
</table>
<br> total de todo los sobres:${proceso.totalDeTodoSobre()}
`