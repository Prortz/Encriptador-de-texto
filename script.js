// Encriptador de texto: cada vocal se cambia por un fragmento, y el fragmento vuelve a la vocal.
const REGLAS = { e: "enter", i: "imes", a: "ai", o: "ober", u: "ufat" };
const INVERSAS = Object.fromEntries(Object.entries(REGLAS).map(([vocal, trozo]) => [trozo, vocal]));

// Las vocales con acento no tienen regla: se avisa en vez de dejarlas sin encriptar.
const CON_ACENTO = /[áéíóúàèìòùäëïöüâêîôû]/;

const entrada = document.getElementById("texto");
const aviso = document.getElementById("aviso");
const icono = document.getElementById("icono-estado");
const titulo = document.getElementById("titulo-resultado");
const cuerpo = document.getElementById("texto-resultado");
const botonCopiar = document.getElementById("btn-copiar");

let resultado = "";
let temporizador = null;

function encriptar(texto) {
    return texto.replace(/[eiaou]/g, (vocal) => REGLAS[vocal]);
}

function desencriptar(texto) {
    return texto.replace(/enter|imes|ai|ober|ufat/g, (trozo) => INVERSAS[trozo]);
}

function mostrarAviso(mensaje) {
    aviso.textContent = mensaje;
    aviso.hidden = false;
}

function ocultarAviso() {
    aviso.hidden = true;
}

function mostrarVacio() {
    resultado = "";
    icono.setAttribute("href", "#ico-vacio");
    titulo.textContent = "Ningún mensaje fue encontrado";
    cuerpo.textContent = "Ingresa el texto que deseas encriptar o desencriptar";
    cuerpo.classList.remove("es-resultado");
    botonCopiar.hidden = true;
}

function mostrarResultado(mensaje, texto, dibujo) {
    resultado = texto;
    clearTimeout(temporizador);
    icono.setAttribute("href", dibujo);
    titulo.textContent = mensaje;
    cuerpo.textContent = texto;
    cuerpo.classList.add("es-resultado");
    botonCopiar.textContent = "Copiar";
    botonCopiar.hidden = false;
}

// Devuelve el texto listo para procesar, o null si no sirve (y lo dice).
function leerTexto() {
    const texto = entrada.value.toLowerCase();

    if (texto.trim() === "") {
        mostrarAviso("Debes ingresar un texto.");
        mostrarVacio();
        entrada.focus();
        return null;
    }
    if (CON_ACENTO.test(texto)) {
        mostrarAviso("Quita los acentos: solo se admiten letras minúsculas y sin acentos.");
        mostrarVacio();
        entrada.focus();
        return null;
    }

    ocultarAviso();
    return texto;
}

function alEncriptar() {
    const texto = leerTexto();
    if (texto !== null) mostrarResultado("Texto encriptado con éxito", encriptar(texto), "#ico-cerrado");
}

function alDesencriptar() {
    const texto = leerTexto();
    if (texto !== null) mostrarResultado("Texto desencriptado con éxito", desencriptar(texto), "#ico-abierto");
}

// Copia con el portapapeles del navegador; si no se puede (sin https o sin permiso), usa el método clásico.
async function copiarAlPortapapeles(texto) {
    if (navigator.clipboard && window.isSecureContext) {
        try {
            await navigator.clipboard.writeText(texto);
            return;
        } catch (error) {
            // Se sigue con el método clásico.
        }
    }
    const auxiliar = document.createElement("textarea");
    auxiliar.value = texto;
    auxiliar.setAttribute("readonly", "");
    auxiliar.style.position = "fixed";
    auxiliar.style.opacity = "0";
    document.body.appendChild(auxiliar);
    auxiliar.select();
    const copiado = document.execCommand("copy");
    auxiliar.remove();
    if (!copiado) throw new Error("No se pudo copiar");
}

async function alCopiar() {
    if (resultado === "") return;
    try {
        await copiarAlPortapapeles(resultado);
        botonCopiar.textContent = "Copiado";
        icono.setAttribute("href", "#ico-copiado");
    } catch (error) {
        botonCopiar.textContent = "No se pudo copiar";
    }
    clearTimeout(temporizador);
    temporizador = setTimeout(() => {
        botonCopiar.textContent = "Copiar";
        if (resultado !== "") icono.setAttribute("href", titulo.textContent.includes("desencriptado") ? "#ico-abierto" : "#ico-cerrado");
    }, 2000);
}

document.getElementById("btn-encriptar").addEventListener("click", alEncriptar);
document.getElementById("btn-desencriptar").addEventListener("click", alDesencriptar);
botonCopiar.addEventListener("click", alCopiar);
entrada.addEventListener("input", ocultarAviso);
