const stringsAbout = [
    {
        icon: "📌",
        title: 'Nuestra misión',
        text1: '<b>Construir:</b> Documentamos prototipos, componentes y procesos de fabricación.',
        text2: '<b>Compartir:</b> Publicamos bitácoras reproducibles de electrónica, impresión 3D, papercraft y audio.',
        text3: '<b>Iterar:</b> Conservamos los aprendizajes de cada experimento para convertirlos en mejores proyectos.',
    },
    {
        icon: "📎",
        title: '¿A quién va dirigido Geekeando?',
        text1: 'A makers, estudiantes, docentes y personas interesadas en aprender mediante prototipos de hardware y fabricación digital.',
        text2: '',
        text3: '',
    },
    {
        icon: "📖",
        title: '¿Qué nos hace únicos?',
        text1: '<b>Documentación práctica:</b> Cada proyecto reúne materiales, pasos, archivos y aprendizajes.',
        text2: '<b>Enfoque abierto:</b> Priorizamos recursos reutilizables y referencias transparentes.',
        text3: '<b>Identidad maker:</b> Conectamos software, electrónica, fabricación y cultura geek.',
    },
];

const stringsContact = [
    {
        icon: 'mdi:toolbox-outline',
        title: 'Proyectos del laboratorio',
        text1: 'Consulta los proyectos, materiales y bitácoras publicados por Geekeando.',
        text2: '',
        text3: '',
        link: {href:'/projects', text:'Explorar proyectos'},
    },
    {
        icon: 'mdi:comment-question-outline',
        title: 'FAQ',
        text1: 'Explore nuestras preguntas frecuentes para obtener respuestas rápidas y claras a las dudas más comunes.',
        text2: '',
        text3: '',
        link: {href:'/faq', text:'Visitar FAQ'},
    },
    {
        icon: 'mdi:envelope-open-outline',
        title: 'Contacto directo',
        text1: 'Para propuestas abiertas o consultas de colaboración, también puedes escribirnos directamente.',
        text2: '',
        text3: '',
        link: {href:'mailto:lab@geekeando.net', text:'lab@geekeando.net'},
    },
];
export const stringsFAQ = {
    categories: [
        {
            id: "general",
            name: "General",
            icon: "mdi:help-circle",
            questions: [
                {
                    question: "¿Qué es Geekeando?",
                    answer: "Geekeando es un laboratorio maker que documenta proyectos de electrónica, impresión 3D, papercraft, audio y prototipado."
                },
                {
                    question: "¿Es gratuito el contenido?",
                    answer: "Sí. Los proyectos publicados pueden consultarse sin crear una cuenta ni suscripción."
                }
            ]
        },
        {
            id: "proyectos",
            name: "Proyectos",
            icon: "mdi:toolbox-outline",
            questions: [
                {
                    question: "¿Cómo se publica un nuevo proyecto?",
                    answer: "Los proyectos se documentan con una carpeta propia que contiene portada, pasos, galería y archivos descargables."
                },
                {
                    question: "¿Todos los proyectos incluyen archivos descargables?",
                    answer: "No. Solo se publican archivos cuando existen, son seguros de compartir y tienen una licencia o autorización adecuada."
                }
            ]
        },
        {
            id: "contenido",
            name: "Contacto",
            icon: "mdi:email-fast-outline",
            questions: [
                {
                    question: "¿Con qué frecuencia se publican proyectos?",
                    answer: "No hay una frecuencia automática. Se publica cuando un prototipo cuenta con documentación útil y verificable."
                },
                {
                    question: "¿Dónde envío una propuesta de colaboración?",
                    answer: "Usa /uplink para propuestas de proyectos o /contact para consultas generales."
                }
            ]
        }
    ]
};
export default {
    stringsAbout,
    stringsContact,
    stringsFAQ,
};