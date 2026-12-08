/* TU CONTENIDO VIVE AQUI. Edita este archivo y la pagina se actualiza sola. */
window.SITE = {
  name: "NICOLE",
  query: "SELECT * FROM nicole;",
  role: "Estudiante de Ingeniería de Sistemas. Análisis de datos y Business Intelligence.",
  about: "Aquí va tu presentación corta en dos o tres líneas, escrita con tus palabras.",
  facts: ["Chincha, Perú", "Ingeniería de Sistemas"],
  /* level es el alto de la barra en Power BI, de 0 a 100. Ajústalo a tu gusto. */
  skills: [
    { name: "SQL Server", level: 85 },
    { name: "Power BI", level: 80 },
    { name: "Excel", level: 75 },
    { name: "Python", level: 55 },
    { name: "Git", level: 60 }
  ],
  filters: ["Todos", "BI", "Datos", "Web"],
  /* Agrega proyectos aqui. tag debe ser uno de los filtros.
     { title: "Nombre", tag: "BI", desc: "Una frase", tools: ["SQL Server", "Power BI"], img: "assets/proyecto1.png", link: "https://..." }
     img, tools y link son opcionales. */
  projects: [],
  contact: [
    { label: "tu correo", href: "nmendozamantari@gmail.com" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/nicole-m-314213263/" },
    { label: "GitHub", href: "https://github.com/nmendozamantari-ops" },
    { label: "Descargar CV", href: "assets/cv.pdf", cls: "cv" }
  ],
  /* Decoraciones flotantes por seccion. Usa texto para fichas o svg y db, bars, donut, table para iconos. */
  decor: {
    "inicio": ["svg:db", "SELECT", "svg:bars", "JOIN", "svg:donut", "DAX"],
    "sobre-mi": ["WHERE", "svg:table", "GROUP BY"],
    "tecnologias": ["svg:donut", "ETL"],
    "proyectos": ["svg:bars", "KPI", "svg:donut", "DAX"],
    "contacto": ["svg:db", "COMMIT", "svg:table"]
  },
  ticker: ["SELECT", "JOIN", "GROUP BY", "ETL", "DAX", "KPI", "COMMIT", "INDEX", "VIEW", "MEASURE"],
  /* Mensajes que salen como la consola de SQL Server mientras cargan las tecnologias */
  log: { insert: "INSERT INTO tecnologias (nombre, nivel) VALUES ('{n}', {l});", ok: "(1 fila afectada)", final: ["COMMIT TRANSACTION;", "Power BI. Dataset actualizado, 0 errores."] },
  refreshLog: ["REFRESH dataset contacto;", "Conectando con la fuente... OK", "(3 filas afectadas)", "Dataset actualizado. Escríbeme."],
  /* Comandos de la terminal. Agrega los que quieras. */
  commands: {
    hola: "Hola, soy Nicole. Bienvenido a mi portafolio.",
    skills: "SQL Server, Power BI, Excel, Python, Git.",
    cv: "Búscalo en la sección Hablemos.",
    contacto: "Presiona Refresh al final de la página.",
    select: "nombre | enfoque\nNicole | Análisis de datos y BI\n(1 fila afectada)",
    etl: "Extraer, transformar y cargar. Baja a Tecnologías para verlo en vivo."
  }
};
