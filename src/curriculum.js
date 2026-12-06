// Datos del currículum (copiados de curriculum_personal/src/data.js).
// Si actualizas el CV, actualiza también este archivo.
export const curriculum = {
  nombre: 'Diego Eduardo Perdomo Gómez',
  datos: [
    { etiqueta: 'Edad', valor: '24 años' },
    { etiqueta: 'Residencia', valor: 'Villanueva, Cortés' },
    { etiqueta: 'Idiomas', valor: 'Inglés avanzado' },
  ],
  descripcion: [
    'Soy un profesional con más de 3 años de experiencia, apasionado por la tecnología y las novedades que surgen con el paso del tiempo. Poseo amplia experiencia en el uso de equipos de cómputo tanto a nivel de software como hardware. Me encuentro cursando una carrera universitaria con un total de 18 clases aprobadas.',
    'Mantengo una actitud proactiva hacia el aprendizaje continuo y afronto nuevos desafíos con determinación, orientado al desarrollo personal y la mejora constante.',
  ],
  // Formato compatible con <LineaTiempo />: puesto, lugar, periodo (chip) y detalle
  experienciaLaboral: [
    {
      puesto: 'Asistente de director del departamento de informática',
      lugar: 'Bufete Mejía & Asociados',
      periodo: 'nov 2022 – nov 2026',
      detalle:
        'Administración de sistemas, implementación de medidas de acción en sistemas de seguridad, administración de usuarios de dominio y de correo electrónico, desarrollo de sistemas y labores de asistente para el director del departamento.',
    },
    {
      puesto: 'Práctica profesional',
      lugar: 'Beneficio Dieck, Villanueva, Cortés',
      periodo: 'ago 2019 – oct 2019',
    },
  ],
  formacion: [
    {
      puesto: 'Licenciatura en Informática Administrativa (en curso)',
      lugar: 'Universidad Nacional Autónoma de Honduras en el Valle de Sula',
      periodo: '18 clases aprobadas',
    },
    {
      puesto: 'Bachillerato Técnico Profesional en Informática',
      lugar: 'Instituto Técnico del Valle, Villanueva, Cortés',
    },
    {
      puesto: 'Curso en Instalación y Reparación de Equipos de Cómputo',
      lugar: 'Capacítate para el Empleo, Fundación Carlos Slim',
      periodo: 'Curso en línea',
    },
    {
      puesto: 'Cursos de desarrollo front-end orientados a React y JavaScript',
      lugar: 'Meta (Facebook) y Coursera',
      periodo: 'Cursos en línea',
    },
  ],
  experiencias: [
    {
      grupo: 'Desarrollo web',
      items: [
        'Diseño de interfaces HTML con JavaScript de React y empaquetador Vite',
        'Creación de landing pages con React',
        'Creación de firmas HTML responsive de correo',
      ],
    },
    {
      grupo: 'Servidores e infraestructura',
      items: [
        'Levantamiento de LAMP para intranet mediante Linux y Docker',
        'Manejo del entorno de Windows Server 2019',
        'Administración de Active Directory para Windows Server 2019',
        'Creación de usuarios de Active Directory',
        'Administración y creación de políticas de recursos compartidos de Active Directory',
        'Administración y creación de recursos compartidos para Windows Server 2019',
        'Configuración de respaldos de sistema para Windows Server 2019',
      ],
    },
    {
      grupo: 'Correo y comunicaciones',
      items: [
        'Administración de cuentas de usuarios de correo para Microsoft Exchange 2019',
        'Configuración de cuentas de correo en Microsoft Outlook y Exchange empresarial',
        'Configuración de respaldos y autoarchivados de correos electrónicos',
        'Administración de plantas telefónicas Grandstream',
      ],
    },
    {
      grupo: 'Soporte técnico y redes',
      items: [
        'Coordinación de equipo en soporte técnico para usuarios',
        'Mantenimientos preventivos y correctivos para equipos de cómputo',
        'Instalación de sistemas operativos Windows 10, 11 y Windows Server',
        'Uso de software de acceso remoto: TeamViewer, AnyDesk y Google Remote Desktop',
        'Administración y configuración de impresoras en red (protocolo IP)',
        'Configuración de routers para uso en oficina',
        'Manejo de herramientas para cableado de red',
      ],
    },
    {
      grupo: 'Ofimática',
      items: [
        'Uso avanzado de software de ofimática (Word, Excel, Access, Publisher, PowerPoint y Visio)',
      ],
    },
  ],
  conocimientos: [
    'JavaScript y React para diseño de interfaces',
    'PHP para manejo de consultas jQuery cliente-servidor',
    'Operaciones con Node.js',
    'Lenguaje, utilización e implementación de Docker',
    'Virtualización con Microsoft Hyper-V Server y VMware Workstation',
    'Lenguaje SQL y MySQL',
    'Generación de tablas y queries para SQL Server y MySQL',
    'SQL Server Express 2017 y 2022 mediante SQL Server Management Studio',
    'CMS WordPress (plantillas y plugins)',
    'HTML y CSS en línea orientado a mensajes de correo electrónico',
    'Visual Basic for Applications para Microsoft Office',
    'Microsoft Access como herramienta para desarrollar sistemas',
    'Proceso de desarrollo de un sistema',
    'Uso de inteligencia artificial para resolución de problemas informáticos y escritura de código',
  ],
  tecnologias: [
    'React', 'JavaScript', 'Vite', 'HTML', 'CSS', 'PHP', 'Node.js', 'Docker', 'Linux',
    'SQL Server', 'MySQL', 'WordPress', 'Windows Server', 'Active Directory', 'Exchange',
    'Hyper-V', 'VMware', 'VBA', 'Access',
  ],
  actitudes: [
    'Responsabilidad', 'Proactividad', 'Respeto', 'Trabajo en equipo', 'Iniciativa',
    'Disposición de aprendizaje',
  ],
}
