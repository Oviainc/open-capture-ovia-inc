# Prueba Capture OVIA

Clips de prueba grabados por agentes para las entregas de OVIA. Un agente de código graba un cambio construido, edita la grabación hasta lograr una demostración corta o una comparación Antes y Después, enmascara los datos personales y se detiene en una puerta de aprobación humana nombrada antes de cualquier publicación o envío.

## Contenido del repositorio

- El motor de captura, derivado del plugin abierto Open Capture. Ver NOTICE.md para la fuente, el commit de origen fijado y los términos de licencia. El manual de origen vive en UPSTREAM-README.md.
- La carpeta ovia, la capa OVIA:
  - style-preset.json, el estilo de la casa y las reglas de subtítulos en forma legible por máquina.
  - screenplay-master.json, un guion maestro con pistas de subtítulos en inglés, francés y español, máscaras nombradas y el bloque de aprobación.
  - build-screenplay.mjs, un generador que produce un archivo Screenplay v1 válido para un idioma elegido.
  - check-screenplay.mjs, la puerta de preflight. La puerta revisa la longitud y el juego de caracteres de los subtítulos, el orden de los subtítulos, la cobertura de las máscaras en rectángulo y en tiempo, la seguridad del fotograma de portada, el bloque de aprobación, el acento de la casa, los modos de visualización de la escritura y la presencia de la pista del idioma elegido.
  - CAPTURE-EDIT-RULES.md, el conjunto completo de reglas en palabras.

## Inicio rápido

```
node src/cli/index.mjs doctor --json
node ovia/build-screenplay.mjs --master ovia/screenplay-master.json --lang fr --out screenplay.fr.json
node ovia/check-screenplay.mjs --master ovia/screenplay-master.json --screenplay screenplay.fr.json --lang fr
node src/cli/index.mjs validate screenplay.fr.json --json
node src/cli/index.mjs render screenplay.fr.json -o proof-fr.mp4 --json
```

Requisitos: Node.js 22 o posterior, FFmpeg y ffprobe en el PATH. Cero dependencias npm en el motor.

## Flujo de trabajo

1. Planificar la lista de tomas y nombrar cada campo que necesita una máscara.
2. Grabar solo con cuentas de prueba.
3. Construir el guion para el idioma elegido y pasar la puerta.
4. Renderizar, luego ver el archivo completo a tamaño final y revisar cada máscara en cada zoom.
5. Una persona nombrada aprueba un archivo exacto para un destino exacto.
6. Compartir el archivo aprobado. Guardar el guion con el registro del trabajo.

## Estado

Prueba de Fase 0 superada el 12 de diciembre de 2026 con el cambio de idioma de la página principal de OVIA: grabación, guion validado, renderizados enmascarados en dos formatos, un segundo renderizado con una huella de fotograma decodificado idéntica, y un renderizado de subtítulos en francés verificado fotograma a fotograma. La Fase 1 agrega esta capa OVIA. La subida de este árbol a la organización Oviainc corre por la vía de GitHub.
