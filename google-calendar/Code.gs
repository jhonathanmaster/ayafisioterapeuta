/**
 * ============================================================================
 * AYA Profesionales de la Rehabilitación — Conector con Google Calendar
 * ============================================================================
 * Este script conecta el portal web (https://ayafisioterapeuta.coldesoft.com)
 * con el Google Calendar de ayafisioterapeuta@gmail.com:
 *
 * 1. GET  ?action=busy&year=2027&month=1  -> Devuelve los horarios ocupados del mes.
 * 2. POST { action: "book", ... }         -> Verifica disponibilidad, bloquea y crea el evento.
 * 3. POST { action: "cancel", ... }       -> Elimina el evento del calendario si coincide el código.
 *
 * Instrucciones paso a paso en: google-calendar/INSTALACION.md
 */

const CONFIG = {
  // "primary" usa el calendario principal de la cuenta ayafisioterapeuta@gmail.com.
  // Si prefieres usar un calendario secundario dedicado, pega aquí su ID de calendario.
  CALENDAR_ID: "primary",
  TIMEZONE: "America/Bogota",
  CLINIC_NAME: "AYA Profesionales de la Rehabilitación",
  CLINIC_ADDRESS: "Ciudadela Colpuertos, 3 etapa, Casa 14, Buenaventura - Valle",
  CLINIC_PHONE: "312 822 0688",
  // Envía correo resumen a la cuenta de Google cuando alguien reserva
  SEND_OWNER_EMAIL: true,
  // Horarios evaluados para detectar solapamientos con eventos de Google Calendar
  ALL_SLOTS: ["08:00", "09:00", "10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00"],
  DEFAULT_DURATION_MIN: 50,
};

function getCalendar_() {
  return CONFIG.CALENDAR_ID === "primary"
    ? CalendarApp.getDefaultCalendar()
    : CalendarApp.getCalendarById(CONFIG.CALENDAR_ID);
}

function jsonResponse_(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function pad2_(n) {
  return n < 10 ? "0" + n : String(n);
}

function buildLocalDate_(isoDate, time24) {
  const parts = isoDate.split("-").map(Number);
  const t = time24.split(":").map(Number);
  return new Date(parts[0], parts[1] - 1, parts[2], t[0], t[1], 0, 0);
}

/**
 * Maneja peticiones GET:
 * - ?action=ping
 * - ?action=busy&year=2027&month=1 (month: 1..12)
 */
function doGet(e) {
  try {
    const params = (e && e.parameter) || {};
    const action = params.action || "ping";
    const cal = getCalendar_();

    if (!cal) {
      return jsonResponse_({ ok: false, error: "CALENDAR_NOT_FOUND" });
    }

    if (action === "ping") {
      return jsonResponse_({
        ok: true,
        service: CONFIG.CLINIC_NAME,
        calendar: cal.getName(),
        timezone: CONFIG.TIMEZONE,
      });
    }

    if (action === "busy") {
      const year = Number(params.year);
      const month = Number(params.month); // 1..12
      if (!year || !month || month < 1 || month > 12) {
        return jsonResponse_({ ok: false, error: "INVALID_MONTH" });
      }

      const monthStart = new Date(year, month - 1, 1, 0, 0, 0);
      const monthEnd = new Date(year, month, 0, 23, 59, 59);
      const events = cal.getEvents(monthStart, monthEnd);
      const daysInMonth = monthEnd.getDate();

      const busy = {};

      for (let day = 1; day <= daysInMonth; day++) {
        const iso = year + "-" + pad2_(month) + "-" + pad2_(day);
        const dayBusySlots = [];

        for (let s = 0; s < CONFIG.ALL_SLOTS.length; s++) {
          const slot = CONFIG.ALL_SLOTS[s];
          const slotStart = buildLocalDate_(iso, slot);
          const slotEnd = new Date(slotStart.getTime() + CONFIG.DEFAULT_DURATION_MIN * 60 * 1000);

          const overlaps = events.some(function (ev) {
            // Si es evento de todo el día, bloquea toda la jornada
            if (ev.isAllDayEvent()) {
              const evStart = ev.getAllDayStartDate();
              const evEnd = ev.getAllDayEndDate();
              return slotStart >= evStart && slotStart < evEnd;
            }
            const evStart = ev.getStartTime();
            const evEnd = ev.getEndTime();
            return evStart < slotEnd && evEnd > slotStart;
          });

          if (overlaps) {
            dayBusySlots.push(slot);
          }
        }

        if (dayBusySlots.length > 0) {
          busy[iso] = dayBusySlots;
        }
      }

      return jsonResponse_({ ok: true, year: year, month: month, busy: busy });
    }

    return jsonResponse_({ ok: false, error: "UNKNOWN_ACTION" });
  } catch (err) {
    return jsonResponse_({ ok: false, error: String(err) });
  }
}

/**
 * Maneja peticiones POST (Content-Type: text/plain con JSON en el cuerpo):
 * - action: "book"   -> Reserva y crea evento en Google Calendar
 * - action: "cancel" -> Cancela evento existente verificando el código
 */
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);

    const raw = (e && e.postData && e.postData.contents) || "{}";
    const data = JSON.parse(raw);
    const action = data.action || "book";
    const cal = getCalendar_();

    if (!cal) {
      return jsonResponse_({ ok: false, error: "CALENDAR_NOT_FOUND" });
    }

    if (action === "cancel") {
      if (!data.eventId || !data.code) {
        return jsonResponse_({ ok: false, error: "MISSING_CANCEL_DATA" });
      }
      const ev = cal.getEventById(data.eventId);
      if (ev && String(ev.getDescription()).indexOf(data.code) !== -1) {
        ev.deleteEvent();
        return jsonResponse_({ ok: true, cancelled: true });
      }
      return jsonResponse_({ ok: false, error: "EVENT_NOT_FOUND" });
    }

    if (action === "book") {
      if (!data.date || !data.time || !data.patientName || !data.patientPhone) {
        return jsonResponse_({ ok: false, error: "MISSING_REQUIRED_FIELDS" });
      }

      const duration = Number(data.duration) || CONFIG.DEFAULT_DURATION_MIN;
      const start = buildLocalDate_(data.date, data.time);
      const end = new Date(start.getTime() + duration * 60 * 1000);

      // Doble verificación en tiempo real para evitar citas duplicadas
      const conflicts = cal.getEvents(start, end);
      if (conflicts.length > 0) {
        return jsonResponse_({ ok: false, error: "SLOT_TAKEN" });
      }

      const code = data.code || "AYA-" + new Date().getFullYear() + "-" + Math.floor(1000 + Math.random() * 9000);
      const title = "Cita AYA: " + (data.reasonLabel || "Fisioterapia") + " — " + data.patientName;
      const location =
        data.modality === "Consultorio"
          ? CONFIG.CLINIC_ADDRESS
          : (data.modality || "Atención") + " — Buenaventura, Valle";

      const descriptionLines = [
        "Código de reserva: " + code,
        "Paciente: " + data.patientName,
        "WhatsApp / Celular: " + data.patientPhone,
        "Motivo: " + (data.reasonLabel || "Fisioterapia"),
        "Plan: " + (data.planName || "Valoración inicial"),
        "Modalidad: " + (data.modality || "Consultorio"),
        "Duración: " + duration + " min",
      ];
      if (data.notes) {
        descriptionLines.push("Notas del paciente: " + data.notes);
      }
      descriptionLines.push("", "Agendado desde https://ayafisioterapeuta.coldesoft.com");

      const event = cal.createEvent(title, start, end, {
        location: location,
        description: descriptionLines.join("\n"),
      });

      // Enviar correo de aviso a la fisioterapeuta (opcional)
      if (CONFIG.SEND_OWNER_EMAIL) {
        try {
          const ownerEmail = Session.getEffectiveUser().getEmail();
          if (ownerEmail) {
            MailApp.sendEmail({
              to: ownerEmail,
              subject: "Nueva cita agendada [" + code + "] — " + data.patientName,
              body:
                "Se registró una nueva cita desde el portal web de " +
                CONFIG.CLINIC_NAME +
                ":\n\n" +
                "Fecha: " + data.date + " a las " + data.time + "\n" +
                descriptionLines.join("\n"),
            });
          }
        } catch (mailErr) {
          // Si no se autorizó correo, el evento igual queda creado en Google Calendar
        }
      }

      return jsonResponse_({
        ok: true,
        code: code,
        eventId: event.getId(),
      });
    }

    return jsonResponse_({ ok: false, error: "UNKNOWN_ACTION" });
  } catch (err) {
    return jsonResponse_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}
