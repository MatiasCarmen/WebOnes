export const company = "WEBONES CONSULTORES EN SISTEMA Y SOFTWARE S.A.C.";
export const siteName = "WebOnes";
export const nav = [
  { label: "Inicio", href: "/" },
  { label: "Servicios", href: "/servicios" },
  { label: "Soluciones", href: "/soluciones" },
  { label: "Proyectos", href: "/proyectos" },
  { label: "Nosotros", href: "/nosotros" },
  { label: "Contacto", href: "/contacto" },
] as const;

export const services = [
  {
    slug: "desarrollo-software",
    title: "Desarrollo de software",
    short:
      "Aplicaciones web y sistemas a medida para gestionar las operaciones de tu empresa.",
    detail:
      "Definimos usuarios, permisos y tareas. Diseñamos las pantallas, desarrollamos el sistema y documentamos su uso.",
    sectionTitle: "Del alcance al sistema.",
    points: [
      "Usuarios, permisos y tareas",
      "Diseño de pantallas",
      "Desarrollo y documentación",
    ],
    marker: "01",
  },
  {
    slug: "automatizacion",
    title: "Automatización de procesos",
    short:
      "Conectamos tus herramientas para evitar registros duplicados y tareas manuales.",
    detail:
      "Identificamos pasos repetitivos, definimos reglas y dejamos un registro de las excepciones para que tu equipo pueda revisarlas.",
    sectionTitle: "Entradas, reglas y excepciones.",
    points: ["Pasos repetitivos", "Reglas acordadas", "Registro de excepciones"],
    marker: "02",
  },
  {
    slug: "consultoria",
    title: "Consultoría tecnológica",
    short:
      "Evaluamos tus sistemas y te ayudamos a decidir qué mejorar, integrar o reemplazar.",
    detail:
      "Revisamos dependencias y riesgos. Entregamos un plan ordenado por impacto, esfuerzo y continuidad de la operación.",
    sectionTitle: "Diagnóstico y prioridades.",
    points: [
      "Revisión de sistemas",
      "Dependencias y riesgos",
      "Plan de trabajo priorizado",
    ],
    marker: "03",
  },
] as const;

export const solutions = [
  {
    title: "Gestión de pedidos",
    description:
      "Reúne ventas y operaciones en un solo flujo. Cada pedido conserva su responsable, estado y fecha de entrega.",
    steps: ["Solicitud", "Validación", "Entrega"],
  },
  {
    title: "Aprobación de compras",
    description:
      "Define quién autoriza cada compra según el importe. El equipo puede consultar el estado y el motivo de cada decisión.",
    steps: ["Requisición", "Aprobación", "Orden de compra"],
  },
  {
    title: "Reportes de gestión",
    description:
      "Consolida datos de distintas áreas y revisa los indicadores sin preparar un archivo nuevo cada semana.",
    steps: ["Fuentes", "Consolidación", "Panel de control"],
  },
] as const;

// Un proyecto solo se publica después de registrar permiso y evidencia comprobable.
export type Project = {
  title: string;
  scope: string;
  permissionRef: string;
  evidence: string;
};
export const portfolio: Project[] = [];
