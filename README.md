# Guia1-Introduccion-al-backend

## Proceso de configuración

1. ¿Qué pasos realizaste desde la creación de la carpeta hasta la ejecución del servidor?

* Crear el repositorio "Guia1-Introduccion-al-backend" en GitHub (se incluye el README.md al crearlo)
* Clonar el repositorio en la carpeta "Guia1"
* Se ejecuta el comando "npm init -y" dentro de "Guia1" (esto genera el archivo packege.json)
* Se ejecuta el comando "npm install express" dentro de "Guia1" (esto genera el archivo packege-lock.json, y define a express como una dependencia, como se ve en package.json)
* Se ejecuta el comando "npm install cors" dentro de "Guia1" (esto define a cors como una dependencia, como se ve en package.json)
* Se ejecuta el comando "npm install nodemon" dentro de "Guia1" (esto define a nodemon como una dependencia, como se ve en package.json)

2. ¿Qué función cumple el archivo package.json?

* El archivo package.json se encarga de mantener los datos del repositorio, tales como el título, el/los autor(es), las dependencias, los scripts, entre otros metadatos.

3. ¿Qué ocurre al ejecutar npm install?

* Se descargan los archivos en una carpeta llamada "node_modules", según las dependencias declaradas en package.json

## Comprensión del servidor

4. ¿Qué significa que el servidor esté “escuchando” en un puerto?

* Significa que el servidor se ha conectado al puerto específico definido

5. ¿Qué sucede internamente cuando accedes a http://localhost:3000/?

* El navegador carga un aplicativo que, previamente, se ha definido como "trabajando" en el puerto 3000

## Análisis de Rutas

6. ¿Qué diferencia existe entre cada ruta creada?

* Cada ruta creada se diferencia en el contenido del enlace posterior a "http://localhost:3000". Según el contenido posterior, el navegador accede a un determinado conjunto de información

7. ¿Qué papel cumplen los parámetros request y response?

* El parámetro request define el tipo de petición que realiza el navegador, mientras que el parámetro response define qué acción realizará el servidor en respuesta a la petición dada

## Reflexión Técnica
8. ¿Qué dificultades encontraste?

* Recordar los cambios que se deben hacer en el archivo package.json, así como los que se deben revisar cuando se instala cada dependencia

9. ¿Qué aprendiste que no habías comprendido completamente en la parte teórica?

* Al crear el repositorio de la carpeta, se incluyen elementos nuevos en el archivo package.json (repository, bugs y homepage)

10. ¿Por qué es importante estructurar bien un proyecto desde el inicio?

* Porque cuanto más avance el proyecto, más grande se hace, lo que conlleva mayor código y, por tanto, más dificultades de revisión del mismo. Con una mala estructuración, la revisión se hace imposible, o muy complicada

## Pantallazos

- localhost:3000/

<img width="453" height="165" alt="image" src="https://github.com/user-attachments/assets/9d9b5170-7d71-4e1b-a365-8bc6e9d14408" />

- localhost:3000/aprendices

<img width="460" height="408" alt="image" src="https://github.com/user-attachments/assets/22e438a5-d9f6-4a21-8f99-04df65e655b3" />

- localhost:3000/programas

<img width="462" height="408" alt="image" src="https://github.com/user-attachments/assets/a19f8a4f-51f0-4546-998c-f16ded128d9d" />
