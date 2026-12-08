/* TU CONTENIDO VIVE AQUI. Edita este archivo y la pagina se actualiza sola. */
window.SITE = {
  name: "NICOLE",
  surname: "MENDOZA MANTARI",
  query: "SELECT * FROM nicole;",
  role: "Estudiante de Ingeniería de Sistemas. Análisis de datos y Business Intelligence.",
  about: "Aquí va tu presentación corta en dos o tres líneas, escrita con tus palabras.",
  /* Tabla de Sobre mí, cada linea es campo y valor. Agrega o quita las que quieras. */
  record: { nombre: "Nicole", apellidos: "Mendoza Mantari", enfoque: "Análisis de datos y BI", estudios: "Ingeniería de Sistemas", ciudad: "Chincha, Perú" },
  /* Tecnologias. logo puede ser un enlace o una ruta local como assets/logos/python.svg.
     Si el logo no carga, se muestra un monograma con las iniciales. */
  skills: [
    { name: "SQL Server", kind: "Base de datos", logo: "https://cdn.simpleicons.org/microsoftsqlserver" },
    { name: "Power BI", kind: "Business Intelligence", logo: "https://cdn.simpleicons.org/powerbi" },
    { name: "Excel", kind: "Hojas de cálculo", logo: "https://cdn.simpleicons.org/microsoftexcel" },
    { name: "Python", kind: "Lenguaje", logo: "https://cdn.simpleicons.org/python" },
    { name: "Git", kind: "Control de versiones", logo: "https://cdn.simpleicons.org/git" }
  ],
  filters: ["Todos", "BI", "Datos", "Web"],
  /* Agrega proyectos aqui. tag debe ser uno de los filtros.
     { title: "Nombre", tag: "BI", desc: "Una frase", tools: ["SQL Server", "Power BI"], img: "assets/proyecto1.png", link: "https://..." }
     img, tools y link son opcionales. */
  projects: [],
  contact: [
    { label: "tu correo", href: "mailto:tu@correo.com" },
    { label: "LinkedIn", href: "https://linkedin.com/in/tu-usuario" },
    { label: "GitHub", href: "https://github.com/tu-usuario" },
    { label: "Descargar CV", href: "assets/cv.pdf", cls: "cv" }
  ],
  /* Decoraciones flotantes por seccion. Texto para fichas, o svg y db, bars, donut, table para iconos. */
  decor: {
    "inicio": ["svg:db", "SELECT", "svg:bars", "JOIN", "svg:donut", "DAX"],
    "sobre-mi": ["WHERE", "svg:table", "GROUP BY"],
    "tecnologias": ["svg:donut", "ETL"],
    "proyectos": ["svg:bars", "KPI", "svg:donut", "DAX"],
    "contacto": ["svg:db", "COMMIT", "svg:table"]
  },
  ticker: ["SELECT", "JOIN", "GROUP BY", "ETL", "DAX", "KPI", "COMMIT", "INDEX", "VIEW", "MEASURE"],
  strip: ["DATOS", "INSIGHTS", "DASHBOARDS", "DECISIONES"],
  /* Consola que se escribe sola al llegar a Tecnologias. {n} es la cantidad de tecnologias. */
  log: ["BULK INSERT tecnologias FROM 'mi_stack.csv';", "({n} filas afectadas)", "COMMIT TRANSACTION;", "Power BI. Dataset actualizado, 0 errores."],
  refreshLog: ["REFRESH dataset contacto;", "Conectando con la fuente... OK", "Dataset actualizado."],
  /* Terminal de Sobre mi. Si un comando tiene una lista, responde una distinta cada vez. */
  welcome: ["Terminal de Nicole, versión 1.0", "Escribe ayuda o toca un comando de abajo."],
  suggest: ["hola", "quien", "skills", "select", "ayuda"],
  commands: {
    hola: ["Hola, soy Nicole. Bienvenido a mi portafolio.", "Hola otra vez. Prueba con quien o skills.", "Otro hola, me caes bien. Escribe select para ver mis datos.", "Ya van varios holas. Escribe ayuda para ver qué más puedo hacer."],
    quien: "Soy Nicole Mendoza Mantari, estudiante de Ingeniería de Sistemas enfocada en análisis de datos y Business Intelligence.",
    skills: "SQL Server, Power BI, Excel, Python y Git. Baja a Tecnologías para verlas con su logo.",
    select: "campo | valor\nnombre | Nicole\nenfoque | Análisis de datos y BI\nciudad | Chincha, Perú\n(3 filas afectadas)",
    etl: "Extraer, transformar y cargar. Baja a Tecnologías para ver la carga en vivo.",
    cv: "Búscalo en la sección Hablemos.",
    contacto: "Presiona Refresh al final de la página.",
    sudo: "Buen intento, aquí no tienes permisos de administrador.",
    "drop table": "Ni lo sueñes, esa tabla es importante."
  }
};
