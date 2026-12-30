# Conectar la agenda con Google Calendar (Gratis — 2 minutos)

Esta guía conecta el portal web **https://ayafisioterapeuta.coldesoft.com** con el **Google Calendar** de `ayafisioterapeuta@gmail.com` para que:

- Cada cita reservada en la web aparezca automáticamente en el Google Calendar de tu hermana (y le llegue aviso por correo).
- Si tu hermana bloquea un día o una hora desde su celular en Google Calendar, ese horario quede bloqueado en vivo para todos los pacientes.
- Dos pacientes nunca puedan reservar el mismo turno.

---

## Paso 1: Crear el script en Google (con la cuenta `ayafisioterapeuta@gmail.com`)

1. Abre **https://script.google.com** habiendo iniciado sesión con **`ayafisioterapeuta@gmail.com`**.
2. Haz clic en **Nuevo proyecto**.
3. Cambia el título arriba a: `Agenda AYA Fisioterapia`.
4. Borra el código de ejemplo que aparece en `Código.gs` y pega todo el contenido del archivo `google-calendar/Code.gs` de este repositorio.
5. Pulsa el ícono de **Guardar** (`Ctrl + S` / `Cmd + S`).

## Paso 2: Publicarlo como Aplicación web

1. Haz clic en el botón azul **Implementar** (arriba a la derecha) → **Nueva implementación**.
2. Haz clic en el engranaje junto a *Seleccionar tipo* y elige **Aplicación web**.
3. Configura así los 3 campos:
   - **Descripción:** `Agenda AYA v1`
   - **Ejecutar como:** `Yo (ayafisioterapeuta@gmail.com)`
   - **Quién tiene acceso:** `Cualquier persona` *(necesario para que los pacientes desde la web puedan consultar horarios libres y agendar sin iniciar sesión)*
4. Haz clic en **Implementar**.
5. Google te pedirá autorizar el acceso a tu calendario:
   - Haz clic en **Autorizar acceso** → elige `ayafisioterapeuta@gmail.com`.
   - Si sale *"Google no ha verificado esta aplicación"*, haz clic en **Configuración avanzada** → **Ir a Agenda AYA Fisioterapia (no seguro)** → **Permitir** *(es tu propio script privado, no de terceros)*.
6. Copia la **URL de la aplicación web** que termina en `/exec`, por ejemplo:
   `https://script.google.com/macros/s/AKfycbx.../exec`

## Paso 3: Pegar la URL en el portal web

1. Abre el archivo `app.js` del proyecto.
2. En `CLINIC_CONFIG`, pega tu URL dentro de `googleCalendarApiUrl`:
   ```js
   googleCalendarApiUrl: "https://script.google.com/macros/s/TU_ID_AQUI/exec",
   ```
3. Guarda y sube el cambio a GitHub (`git push`). En menos de 1 minuto tu portal web quedará sincronizado en tiempo real con Google Calendar.
