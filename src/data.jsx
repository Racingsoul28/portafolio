// Contenido del portafolio. Edita aquí los textos, enlaces e imágenes.
// Las descripciones de proyectos aceptan texto o fragmentos JSX (<>...</>) para dar formato.
import { curriculum } from './curriculum.js'

const img = (ruta) => `${import.meta.env.BASE_URL}img/${ruta}`

export const perfil = {
  nombre: 'Diego Gomez',
  titulo: 'Diseñador · Desarrollador · Técnico',
  foto: img('perfil.png'),
  correo: 'diegoperdomo.eg@gmail.com',
  redes: [
    { tipo: 'linkedin', etiqueta: 'LinkedIn', url: 'https://www.linkedin.com/in/diego-perdomo-9695bb1b6/' },
    { tipo: 'github', etiqueta: 'GitHub', url: 'https://github.com/Racingsoul28' },
  ],
  lenguajes: ['JavaScript', 'React', 'HTML', 'CSS', 'PHP', 'SQL', 'Node.js', 'VBA', 'Git'],
}

export const navegacion = [
  { id: 'inicio', etiqueta: 'Inicio', href: 'index.html' },
  { id: 'resumen', etiqueta: 'Resumen', href: 'resume.html' },
  { id: 'proyectos', etiqueta: 'Proyectos', href: 'projects.html' },
  // { id: 'contacto', etiqueta: 'Contacto', href: 'contact.html' },
]

export const inicio = {
  antetitulo: 'Déjeme ayudar a que su negocio',
  lema: 'Crezca y agilice procesos',
  // Botón "Ver currículum" de la portada
  curriculumUrl:
    'https://1drv.ms/b/c/D8C1E0BAAA79AF6B/IQDbVjwzy-jCQpkLniUSL5PGAfxGQ2UKlEENYcZ3YcyycCE?e=pm3g7d',
  acercaDe: {
    saludo: 'Mi nombre es Diego Gomez',
    texto:
      'Soy un técnico en Informática con conocimientos básicos en desarrollo de aplicaciones de escritorio utilizando VBA de Microsoft. Tengo experiencia inicial en la manipulación y automatización de documentos de Office, así como en bases de datos SQL Server y desarrollo web con HTML y CSS. Me encuentro en constante aprendizaje, con interés en mejorar mis habilidades y adquirir más experiencia en el área tecnológica. Destaco por mi capacidad de análisis, resolución de problemas y disposición para aprender nuevas herramientas.',
  },
}

// Página Resumen: misma información que el CV 2026 (src/curriculum.js), con logos y más detalle
export const resumen = {
  // PDF generado desde 'Curriculum Diego Perdomo 28-mar-2026.docx'
  curriculumUrl: `${import.meta.env.BASE_URL}docs/Curriculum-Diego-Perdomo-2026.pdf`,
  experiencia: [
    {
      ...curriculum.experienciaLaboral[0],
      lugar: 'Bufete Mejía & Asociados · San Pedro Sula',
      logo: img('resume/Logo-BMA-300x204.png'),
    },
    {
      puesto: 'Pesador de trilla',
      lugar: 'BECAMO · Villanueva, Cortés',
      periodo: 'dic 2021 – ene 2022',
      logo: img('resume/becamo.png'),
      detalle:
        'Ejercí labores de pesado de café, control de inventario en bodega y registro de planilla para equipo de trabajo. El trabajo consistía en pesar café siguiendo una orden de trabajo, realizando un trabajo en equipo con una cuadrilla que consistía de un operador de montacargas, un pesador y 3 operarios; se llevaba la planilla del equipo.',
    },
    {
      ...curriculum.experienciaLaboral[1],
      lugar: 'Beneficio Dieck · Villanueva, Cortés',
      logo: img('resume/beneficio.png'),
      detalle:
        'Ejercí labores varias dentro y fuera del área de informática, inicialmente como operador de logística y finalizando en el departamento de informática ejerciendo labores de soporte técnico.',
    },
  ],
  formacion: [
    {
      puesto: 'Licenciatura en Informática Administrativa',
      lugar: 'Universidad Nacional Autónoma de Honduras en el Valle de Sula (UNAH VS)',
      periodo: 'En curso',
      logo: img('resume/unah-logo.png'),
      detalle: 'Carrera universitaria en curso, con un total de 18 clases aprobadas.',
    },
    {
      ...curriculum.formacion[1],
      periodo: '2017 – 2018',
      logo: img('resume/itv-logo.png'),
    },
    curriculum.formacion[2],
    curriculum.formacion[3],
  ],
  habilidades: [
    ...curriculum.experiencias,
    {
      grupo: 'Diseño y multimedia',
      items: [
        'Edición de imágenes con Photoshop',
        'Edición de imágenes con Inkscape',
        'Edición de vídeo con CapCut y Filmora',
      ],
    },
  ],
}

export const proyectos = [
  {
    categoria: 'Proyectos de desarrollo',
    items: [
      {
        titulo: 'Módulo de generación de correspondencia',
        icono: img('projects/modulo.png'),
        etiquetas: ['VBA', 'Access', 'SQL Server', 'Outlook'],
        descripcion: [
          <>
            Módulo programado en VBA de Access y con base de datos en SQL Server para un sistema a medida llamado{' '}
            <em>"BMA-SIP"</em>, cuyo fin es la generación de reportes de confirmación de gestiones que se envían a
            clientes por medio de correo electrónico.
          </>,
          <>
            El aplicativo genera un listado con las gestiones trabajadas, conocidas como <em>"expedientes"</em>;
            seguidamente se genera un mensaje de correo electrónico en formato HTML y abre una ventana de Outlook para su
            revisión y envío.
          </>,
        ],
        galeria: [
          { titulo: 'Interfaz', src: img('projects/Interfaz.png') },
          { titulo: 'Correo', src: img('projects/correo.png') },
        ],
      },
    ],
  },
  {
    categoria: 'Desarrollo web',
    items: [
      {
        titulo: 'Página web Little Lemon',
        icono: img('projects/littleLemon.png'),
        descripcion: ['Página creada como parte del curso en desarrollo front-end.'],
        enlace: { texto: 'Ver Little Lemon', url: 'https://racingsoul28.github.io/Little-lemon-project/' },
      },
      {
        titulo: 'Interfaz de login con React',
        icono: img('projects/react.png'),
        etiquetas: ['React'],
        descripcion: [
          'Página creada como parte del curso en desarrollo front-end. Ingrese con las credenciales admin, admin.',
        ],
        enlace: { texto: 'Ver interfaz de login', url: 'https://racingsoul28.github.io/login-example/' },
      },
    ],
  },
]
