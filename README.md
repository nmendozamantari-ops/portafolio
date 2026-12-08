PORTAFOLIO DE NICOLE

Usa GSAP, ScrollTrigger, Draggable y Lenis desde CDN, por eso necesita internet al abrirlo. No hay nada que instalar. Abre index.html con doble clic o usa la extensión Live Server de VS Code.

DONDE CAMBIAR CADA COSA
Colores y tipografías en css/tokens.css. Cambias un valor y se actualiza todo el sitio.
Textos, apellidos, tabla de Sobre mí, tecnologías, proyectos, contacto y comandos de la terminal en js/data.js.
Cada tecnología lleva name, kind y logo. El logo puede ser un enlace o un archivo local en assets/logos. Si no carga se muestran las iniciales.
Foto en assets/foto.png y CV en assets/cv.pdf.

COMO AGREGAR UNA SECCION NUEVA
En index.html copia un bloque section con clase sec. Cambia id, data-title, data-theme (light o dark) y data-bg.
Cambia data-bg por el nombre de una variable de tokens.css, por ejemplo --pink-soft. El fondo se transforma solo hacia ese color al llegar a la sección.
El punto lateral de navegación aparece solo.

COMO AGREGAR UN PROYECTO
En js/data.js agrega un objeto dentro de projects con title, tag, desc y link. El tag debe existir en filters.

PUBLICAR
Vercel. Sube la carpeta a un repositorio de GitHub, entra a vercel.com, elige Add New Project, importa el repositorio y presiona Deploy. No necesita configuración.
GitHub Pages también funciona. En el repositorio ve a Settings, Pages y elige la rama main con la carpeta raíz.

DECORACIONES Y CONSOLA
En js/data.js, decor define las fichas e iconos flotantes de cada sección. Las del inicio se pueden arrastrar. ticker es la cinta de palabras del inicio. log y refreshLog son los mensajes tipo SQL Server que salen al cargar las tecnologías y al presionar Refresh.
