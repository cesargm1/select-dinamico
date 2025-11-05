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
   return comunidad.codigo;
};

const fillProvincias = () => {
    const codigoComunidad = getCode();
    const provinciasFiltradas = provincias.filter(p => p.comunidad === codigoComunidad);
    provinciasSelect.innerHTML = "";
    provinciasFiltradas.forEach((element) => {
    const option = document.createElement("option")
    option.textContent = element.nombre
    option.value = element.codigo;
    provinciasSelect.appendChild(option)
  })
} 

const getCodeProvincias = () => {
  const codigoSeleccionado = provinciasSelect.value;
  const provincia = provincias.find(c => c.codigo === codigoSeleccionado);
   resultado.innerText = `Seleccionaste ${provincia.codigo}`;
   return provincia.codigo;
}


const filLMunicipio = () => {
  const codigoProvincia = getCodeProvincias();
  const municipiosFiltrados = municipios.filter(mu => mu.provincia  === codigoProvincia);
  municipiosSelect.innerHTML = "";
  municipiosFiltrados.forEach((element) => {
  const option = document.createElement("option")
  option.textContent = element.nombre
  option.value = element.codigo;
  municipiosSelect.appendChild(option)
})
}

fillComunidades()
comunidadesSelect.addEventListener("change", getCode)
provinciasSelect.addEventListener("change", getCodeProvincias)
comunidadesSelect.addEventListener("change", fillProvincias)
provinciasSelect.addEventListener("change", filLMunicipio);