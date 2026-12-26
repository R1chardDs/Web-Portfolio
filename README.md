# Richard Ampié · Data & AI Consulting

Portafolio bilingüe de consultoría independiente en datos, inteligencia de negocio, automatización e IA aplicada. Sitio estático compatible con GitHub Pages, servido desde la raíz del repositorio.

## Archivos

- `index.html`: contenido inicial en inglés, estructura accesible y metadatos.
- `content.js`: textos en español e inglés, cuatro servicios de consultoría, un catálogo de 17 proyectos y ocho casos de ingeniería y laboratorios.
- `theme-init.js`: aplica la preferencia de tema antes de cargar los estilos.
- `app.js`: idioma, filtros, detalles de proyectos y borrador de correo.
- `style.css`: identidad visual y estilos responsive.
- `assets/`: vistas previas, insignias, monograma, tarjeta social, CVs y checklists de auditoría.
- `assets/PowerBI-Fabric-Audit-Checklist-EN.pdf` y `assets/Checklist-Auditoria-PowerBI-Fabric-ES.pdf`: lead magnet bilingüe.
- `resume.md`: resumen profesional actualizado con el CV y el puesto actual indicado por Richard.

No requiere npm, un backend, variables de entorno ni credenciales de Power BI. El sitio no envía ni almacena consultas: los botones abren el correo o WhatsApp del visitante. Comienza en inglés y modo claro. El encabezado permite elegir español y modo oscuro; el navegador recuerda esas elecciones. El idioma y los filtros también pueden compartirse mediante `?lang=es&topic=finance&collection=community#projects`. Esta revisión usa preferencias v2 para aplicar el nuevo inicio a visitantes anteriores. Google Fonts es un recurso externo, con fuentes de respaldo del sistema.

## Revisión local

Desde esta carpeta ejecutar `python -m http.server 8765 --bind 127.0.0.1` y abrir `http://127.0.0.1:8765`. También se puede abrir `index.html` directamente. El formulario prepara un correo con asunto y cuerpo editables y abre el cliente de correo del visitante. Requiere una aplicación o manejador de correo configurado; el envío lo confirma el visitante desde allí.

## Mantenimiento

En `content.js`, los valores en listas siguen el orden español, inglés. Los enlaces de Microsoft Community están en el campo `community` de cada proyecto. Actualizar también el HTML inicial cuando se cambie texto o enlaces visibles, para mantener la versión sin JavaScript y la vista traducida consistentes.

Cada proyecto define sus etiquetas en `topics`. Los filtros de colección usan `category` y el enlace `community`. El orden del catálogo determina la selección inicial. Tras editarlas, ejecutar `node scripts/render-business-cases.cjs` para actualizar el HTML en inglés. Con `--check` se verifica la sincronización. Una ficha con captura y sin URL ofrece la captura. El indicador `upcoming` reserva el espacio de una demo pendiente.

Las rutas de recursos son relativas para funcionar bajo `/Web-Portfolio/`. Los reportes se abren en otra pestaña; no se precargan iframes de Power BI.

## Publicación

El sitio se publica en la rama `main` de este repositorio y se despliega con la configuración existente de GitHub Pages. La revisión incluye temas navy blue claro y oscuro, ocho casos de ingeniería y una galería con filtros combinables por tema y colección.

Dominio principal: https://richardampie.com/. GitHub Pages conserva la publicación desde `main`, con `CNAME` en la raíz y HTTPS obligatorio. Hostinger administra el DNS: cuatro registros A de GitHub Pages para `@`, CNAME `www` hacia `r1chardds.github.io` y TXT de verificación de propiedad. `www` redirige al dominio principal. Los metadatos, la URL canónica y JSON-LD usan el dominio propio. No se creó un Site en ChatGPT.

## Criterio editorial

- Las cifras actualizadas por Richard el 26 de diciembre de 2026 son más de 130 reportes desarrollados y más de 300 reportes auditados y supervisados. En Now Optics supervisa más de 120 reportes y migró más de 50. Esas cifras, junto con E. Chamorro Industrial, proyectos personales o de portafolio y consultoría independiente, sostienen los totales de trayectoria.
- El plazo aproximado de medio día es experiencia propia con requisitos definidos, no un compromiso universal.
- El reconocimiento enlaza al anuncio público de Judges’ Favorites. No se afirma haber ganado el campeonato ni se presenta un ranking específico sin una fuente que lo acredite.
- Hay cuatro certificaciones obtenidas y dos en preparación.
- Los reportes públicos son proyectos de portafolio y concurso. No se presentan como contratos de clientes ni como implementaciones productivas.

## Ingeniería y laboratorios

La sección de ingeniería conserva cuatro casos profesionales y cuatro laboratorios del portafolio previo. Los casos tienen resúmenes técnicos y resultados con contexto, sin datos internos. El laboratorio de Fórmula 1 enlaza al repositorio público verificado `R1chardDs/Formula1`. Los antiguos enlaces de ejemplo no se reutilizan.

## Interacción y lectura

Los casos se presentan como filas compactas con un titular, una frase breve y un resultado o alcance visible. El detalle técnico usa elementos `details` nativos y conserva la navegación por teclado. En móvil las herramientas se muestran dentro del detalle para mantener la vista inicial breve.

La portada y la sección de ingeniería incluyen ilustraciones conceptuales generadas con ImageGen: una muestra el recorrido desde las fuentes hasta el análisis y otra, las capas de una plataforma de datos. No son capturas de sistemas de clientes. Los títulos de los casos usan 21 px en escritorio y 19 px en móvil; los resúmenes usan 17 y 16 px respectivamente. Ambos temas tienen texto secundario de alto contraste.

La página incorpora entradas suaves al desplazarse, respuestas visuales al pasar el cursor, un indicador de lectura y el resaltado de la sección activa. Las animaciones respetan la preferencia de movimiento reducido del navegador. No se añadieron dependencias de JavaScript.
