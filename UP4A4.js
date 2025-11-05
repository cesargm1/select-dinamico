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

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("user-form");

  form.addEventListener("submit", (e) => {
    e.preventDefault(); 

    let valid = true;

    const nombreInput = form["nombre-apellidos"];
    const nombreValue = nombreInput.value.trim();
    const nombreError = nombreInput.nextElementSibling;

    if (!/^[A-Za-zÁÉÍÓÚáéíóúÑñ]+(\s[A-Za-zÁÉÍÓÚáéíóúÑñ]+){1,4}$/.test(nombreValue)) {
      nombreError.textContent =
        "Nombre obligatorio: 2-5 palabras, solo letras, sin espacios al inicio/final.";
      valid = false;
    } else {
      nombreError.textContent = "";
    }

    const dniInput = form["dni"];
    const dniValue = dniInput.value.trim();
    const dniError = dniInput.nextElementSibling;

    if (!/^\d{8}-[A-Z]$/.test(dniValue)) {
      dniError.textContent = "DNI obligatorio, formato 12345678-X.";
      valid = false;
    } else {
      dniError.textContent = "";
    }

    const telefonoInput = form["telefono"];
    const telefonoValue = telefonoInput.value.trim();
    const telefonoError = telefonoInput.nextElementSibling;

    if (telefonoValue && !/^\d{3}-\d{2}-\d{2}-\d{2}$/.test(telefonoValue)) {
      telefonoError.textContent = "Formato de teléfono incorrecto 000-00-00-00.";
      valid = false;
    } else {
      telefonoError.textContent = "";
    }

    const generoInputs = form.querySelectorAll('input[type="radio"]');
    const generoError = form.querySelectorAll("span.error-text")[2]; 
    if (![...generoInputs].some((input) => input.checked)) {
      generoError.textContent = "Debes seleccionar un género.";
      valid = false;
    } else {
      generoError.textContent = "";
    }

    const usuarioInput = form["nombre-usuario"];
    const usuarioValue = usuarioInput.value.trim();
    const usuarioError = usuarioInput.nextElementSibling;

    if (!/^[A-Za-z0-9][A-Za-z0-9._-]*[A-Za-z0-9]$/.test(usuarioValue)) {
      usuarioError.textContent =
        "Nombre de usuario inválido: debe empezar y terminar con letra o número, solo letras, números, -, ., _";
      valid = false;
    } else {
      usuarioError.textContent = "";
    }

    if (valid) {
      alert("Formulario válido, puedes enviarlo!");
    }

const interestInputs = form.querySelectorAll('fieldset[name="interests"] input[type="checkbox"]');
const interestError = form.querySelector('fieldset[name="interests"] .error-text');

const checkedCount = [...interestInputs].filter(i => i.checked).length;
if (checkedCount < 3) {
  interestError.textContent = "Debes seleccionar al menos 3 intereses.";
  valid = false;
} else {
  interestError.textContent = "";
}

  });
});

fillComunidades()
comunidadesSelect.addEventListener("change", getCode)
provinciasSelect.addEventListener("change", getCodeProvincias)
comunidadesSelect.addEventListener("change", fillProvincias)
provinciasSelect.addEventListener("change", filLMunicipio);