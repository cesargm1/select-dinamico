import { comunidades } from "./UP4A4-comunidades.js";
import { provincias } from "./UP4A4-provincias.js";
import { municipios } from "./UP4A4-municipios.js";

const comunidadesSelect = document.getElementById("comunidades")
const provinciasSelect = document.getElementById("provincias")
const municipiosSelect = document.getElementById("municipios")


const fillComunidades = () => {
  comunidades.forEach((element) => {
  const option = document.createElement("option")
  option.textContent = element.nombre
  option.value = element.codigo;
  comunidadesSelect.appendChild(option)
})
}

const resultado = document.createElement("p");
document.body.appendChild(resultado);

const getCode = () => {
  const codigoSeleccionado = comunidadesSelect.value;
  const comunidad = comunidades.find(c => c.codigo === codigoSeleccionado);
   resultado.innerText = `Seleccionaste ${comunidad.codigo}`;
};

const fillProvincias = () => {
    
} 

 comunidadesSelect.addEventListener("change", getCode)
fillComunidades()