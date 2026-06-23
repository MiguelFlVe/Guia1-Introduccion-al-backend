# Guia1-Introduccion-al-backend

## Proceso de configuración

- ¿Qué pasos realizaste desde la creación de la carpeta hasta la ejecución del servidor?

* Crear el repositorio "Guia1-Introduccion-al-backend" en GitHub (se incluye el README.md al crearlo)
* Clonar el repositorio en la carpeta "Guia1"
* Se ejecuta el comando "npm init -y" dentro de "Guia1" (esto genera el archivo packege.json)
* Se ejecuta el comando "npm install express" dentro de "Guia1" (esto genera el archivo packege-lock.json, y define a express como una dependencia, como se ve en package.json)
* Se ejecuta el comando "npm install cors" dentro de "Guia1" (esto define a cors como una dependencia, como se ve en package.json)
* Se ejecuta el comando "npm install nodemon" dentro de "Guia1" (esto define a nodemon como una dependencia, como se ve en package.json)

- ¿Qué función cumple el archivo package.json?

* El archivo package.json se encarga de mantener los datos del repositorio, tales como el título, el/los autor(es), las dependencias, los scripts, entre otros metadatos.

- ¿Qué ocurre al ejecutar npm install?

* Se descargan los archivos en una carpeta llamada "node_modules", según las dependencias declaradas en package.json

## Comprensión del servidor

- ¿Qué significa que el servidor esté “escuchando” en un puerto?

* Significa que el servidor se ha conectado al puerto específico definido

- ¿Qué sucede internamente cuando accedes a http://localhost:3000/?

* El navegador carga un aplicativo que, previamente, se ha definido como "trabajando" en el puerto 3000

## Análisis de Rutas

- ¿Qué diferencia existe entre cada ruta creada?

* Cada ruta creada se diferencia en el contenido del enlace posterior a "http://localhost:3000". Según el contenido posterior, el navegador accede a un determinado conjunto de información

- ¿Qué papel cumplen los parámetros request y response?

* El parámetro request define el tipo de petición que realiza el navegador, mientras que el parámetro response define qué acción realizará el servidor en respuesta a la petición dada

## Reflexión Técnica
- ¿Qué dificultades encontraste?

* Recordar los cambios que se deben hacer en el archivo package.json, así como los que se deben revisar cuando se instala cada dependencia

- ¿Qué aprendiste que no habías comprendido completamente en la parte teórica?

* Al crear el repositorio de la carpeta, se incluyen elementos nuevos en el archivo package.json (repository, bugs y homepage)

- ¿Por qué es importante estructurar bien un proyecto desde el inicio?

* Porque cuanto más avance el proyecto, más grande se hace, lo que conlleva mayor código y, por tanto, más dificultades de revisión del mismo. Con una mala estructuración, la revisión se hace imposible, o muy complicada

## Pantallazos

- localhost:3000/

![alt text](image.png)

- localhost:3000/aprendices

![alt text](image-2.png)

- localhost:3000/programas

![alt text](image-3.png)