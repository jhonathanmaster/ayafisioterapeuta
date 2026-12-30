# AYA Profesionales de la Rehabilitación — Portal Web

Portal web y sistema de agendamiento de citas online para **AYA Profesionales de la Rehabilitación**, liderado por **Angie Yulieth Arroyo Arroyo** (*Fisioterapeuta y Magíster en Derecho Médico*) en **Buenaventura, Valle del Cauca, Colombia**.

## Características principales

- **Hero clínico fotográfico** con acciones directas (*Agendar cita online* y *WhatsApp 312 822 0688*) y tarjeta interactiva del próximo horario disponible.
- **Selector por motivos reales de consulta** (*Espalda y trabajo*, *Postoperatorio y SOAT*, *Domicilio y adulto mayor*, *Deporte* y *Derecho Médico*) alineado con la demanda fisioterapéutica en Colombia y el Valle del Cauca.
- **Planes con progreso medible** mediante arco goniométrico comparativo (movilidad en grados, dolor EVA y función) y ruta por etapas documentales para **Derecho Médico**.
- **Sección Sobre mí** con formación, experiencia y filosofía de atención.
- **Agenda mensual online** con modalidades (*Consultorio*, *A domicilio*, *Virtual*), bloqueo local de horarios reservados, exportación de eventos **`.ics`**, gestión en **"Mis citas"** y confirmación prellenada por **WhatsApp**.
- **100 % HTML, CSS y JavaScript puro** — ligero, responsivo y listo para alojar en GitHub Pages o `ayafisioterapeuta.coldesoft.com` sin pasos de compilación.

## Estructura del proyecto

```text
.
├── index.html
├── styles.css
├── app.js
└── assets/
    ├── hero-clinic.jpg
    └── valoracion-clinica.jpg
```

## Personalización rápida

- **Conectar con Google Calendar (gratis):** sigue los 3 pasos en [google-calendar/INSTALACION.md](google-calendar/INSTALACION.md) usando `google-calendar/Code.gs` y pega la URL `/exec` en `CLINIC_CONFIG.googleCalendarApiUrl` dentro de `app.js`.
- **Horarios, motivos, planes y datos de contacto:** edita el objeto `CLINIC_CONFIG` al inicio de `app.js`.
- **Fotografías reales:** reemplaza `assets/hero-clinic.jpg` (consultorio) y `assets/valoracion-clinica.jpg` (sección *Sobre mí*) manteniendo los mismos nombres de archivo.

<!-- subframe:start -->
## Design
This app's UI is designed in Subframe: https://app.subframe.com/327de3eba3b8
For new screens and redesigns, start in that project, then implement the design here.
<!-- subframe:end -->
