# Encriptador de texto

Encriptador de texto en HTML, CSS y JavaScript, sin librerías. Cambia cada vocal por un fragmento y deshace el cambio.

**Demo:** https://prortz.github.io/Encriptador-de-texto/

## Reglas

| Vocal | Se cambia por |
| --- | --- |
| `e` | `enter` |
| `i` | `imes` |
| `a` | `ai` |
| `o` | `ober` |
| `u` | `ufat` |

Por ejemplo, `hola mundo` se convierte en `hoberlai mufatndober`, y al desencriptarlo vuelve a `hola mundo`.

## Qué admite

- Solo letras minúsculas y sin acentos. Si escribes mayúsculas, las pasa a minúsculas; si hay vocales con acento, avisa y no encripta.
- Encripta, desencripta y copia el resultado al portapapeles.

## Cómo probarlo

Abre `index.html` en el navegador. No hace falta instalar nada.

## Historia

Proyecto de práctica de 2023. En 2026 se rehízo el diseño, que se descuadraba según el tamaño de la pantalla, y se arregló el botón de copiar.
