/* ==========================================================================
   AYA Profesionales de la Rehabilitación — Portal Clínico y Agenda Online
   Configuración centralizada, selector por dolencia, arco goniométrico y agenda
   ========================================================================== */

const CLINIC_CONFIG = {
  brandName: "AYA Profesionales de la Rehabilitación",
  specialistName: "Angie Yulieth Arroyo Arroyo",
  credentials: "Fisioterapeuta y Magíster en Derecho Médico",
  whatsappNumber: "573128220688",
  phoneDisplay: "312 822 0688",
  email: "ayafisioterapeuta@gmail.com",
  website: "ayafisioterapeuta.coldesoft.com",
  address: "Ciudadela Colpuertos, 3 etapa, Casa 14, Buenaventura - Valle",
  storageKey: "aya_fisioterapia_appointments_v2",
  // URL /exec de Google Apps Script (ver google-calendar/INSTALACION.md)
  // Las citas se guardan y bloquean en tiempo real en Google Calendar.
  googleCalendarApiUrl: "https://script.google.com/macros/s/AKfycbwcJ_UYbtW-OuqWGmE9XGX7q7so3Q8W7xltFFpcmBpuU7S8Nmo14gUpMB57pVB1Xc4/exec",

  schedule: {
    weekday: {
      morning: ["08:00", "09:00", "10:00", "11:00"],
      afternoon: ["14:00", "15:00", "16:00", "17:00"],
    },
    saturday: {
      morning: ["08:00", "09:00", "10:00", "11:00", "12:00"],
      afternoon: [],
    },
  },

  reasons: [
    {
      id: "rehabilitacion-fisica",
      label: "Rehabilitación Física",
      services: [
        "Rehabilitación Física (Terapia física)",
        "Rehabilitación Postoperatoria / Accidente vial",
        "Drenaje Linfático Manual",
        "Termoterapia Clínica",
        "Crioterapia Terapéutica",
      ],
      title: "Terapia física, lumbalgia, postoperatorio, termoterapia, crioterapia y drenaje linfático",
      description:
        "Valoración funcional de columna y articulaciones, recuperación postoperatoria y tras accidentes viales, manejo del dolor laboral y protocolos con medios físicos clínicos.",
      meta: "Atención particular, FOMAG y Coomeva Medicina Prepagada · Consultorio o domicilio",
      cta: "Agendar rehabilitación física",
      defaultModality: "Consultorio",
      recommendedPlanId: "plan-alivio",
      exampleCaption: "Caso de referencia: lumbalgia y movilidad articular",
      unit: "Lectura goniométrica",
      mode: "goniometer",
      arcs: { start: 44, mid: 74, goal: 92 },
      metrics: [
        { label: "Movilidad articular", value: "85° a 165°", note: "Ampliación progresiva" },
        { label: "Dolor en escala EVA", value: "7/10 a 1/10", note: "Control sin recaídas" },
        { label: "Función diaria", value: "40% a 95%", note: "Retorno laboral y casa" },
      ],
    },
    {
      id: "neurologica-domicilio",
      label: "Neurológica y Domicilio",
      services: [
        "Rehabilitación Neurológica (Terapia neurológica)",
        "Fisioterapia Domiciliaria (Buenaventura)",
        "Rehabilitación Adulto Mayor / Prevención de caídas",
        "Rehabilitación Cardiopulmonar",
      ],
      title: "Rehabilitación neurológica, adulto mayor, cuidado crítico y fisioterapia domiciliaria",
      description:
        "Terapia neurológica especializada (secuelas de ACV, movilidad y equilibrio), recuperación cardiopulmonar y sesiones en casa en Buenaventura para pacientes con movilidad reducida.",
      meta: "Atención domiciliaria en Buenaventura · Experiencia en Neosalud, Cosmitet y Recuperar",
      cta: "Agendar terapia neurológica o domicilio",
      defaultModality: "A domicilio",
      recommendedPlanId: "plan-integral",
      exampleCaption: "Caso de referencia: equilibrio, marcha y autonomía en casa",
      unit: "Progreso funcional",
      mode: "goniometer",
      arcs: { start: 36, mid: 70, goal: 88 },
      metrics: [
        { label: "Equilibrio y marcha", value: "40% a 90%", note: "Prevención de caídas" },
        { label: "Control motor", value: "35% a 85%", note: "Progreso acompañado" },
        { label: "Autonomía diaria", value: "40% a 90%", note: "Independencia en hogar" },
      ],
    },
    {
      id: "deporte-flexibilidad",
      label: "Deporte y Flexibilidad",
      services: [
        "Acompañamiento Deportivo",
        "Acondicionamiento Físico",
        "Masaje Deportivo",
        "Ejercicio de Flexibilidad / Actividades Grupales",
      ],
      title: "Acompañamiento deportivo, acondicionamiento físico, masaje deportivo y clases grupales",
      description:
        "Recuperación de esguinces y desgarros, descarga muscular deportiva, ejercicios de flexibilidad para principiantes y acondicionamiento guiado por fisioterapeuta de la Escuela Nacional del Deporte.",
      meta: "Sesiones individuales o actividades grupales · Consultorio Colpuertos",
      cta: "Agendar deporte o flexibilidad",
      defaultModality: "Consultorio",
      recommendedPlanId: "plan-alivio",
      exampleCaption: "Caso de referencia: readaptación deportiva y flexibilidad",
      unit: "Lectura goniométrica",
      mode: "goniometer",
      arcs: { start: 52, mid: 80, goal: 96 },
      metrics: [
        { label: "Rango articular", value: "65% a 100%", note: "Flexibilidad y control" },
        { label: "Fatiga / dolor", value: "7/10 a 0/10", note: "Descarga muscular" },
        { label: "Retorno físico", value: "45% a 98%", note: "Carga progresiva segura" },
      ],
    },
    {
      id: "bienestar-spa",
      label: "Bienestar, Spa y Vitales",
      services: [
        "Masaje Relajante y Reductor",
        "Día de SPA",
        "Spa de Pies (Manicure / Pedicure / Hidratación)",
        "Depilación con Cera",
        "Toma de Signos Vitales (Presión, SpO2, Peso, Temp.)",
      ],
      title: "Masaje relajante y reductor, Día de SPA, Spa de Pies, depilación con cera y signos vitales",
      description:
        "Cuidado integral en un entorno limpio y profesional: masajes terapéuticos, Spa de Pies (exfoliación, hidratación profunda y pintado en francés), depilación higiénica y toma de signos vitales.",
      meta: "Atención con cita previa · Ciudadela Colpuertos 3 etapa Casa 14",
      cta: "Agendar bienestar o Spa",
      defaultModality: "Consultorio",
      recommendedPlanId: "valoracion-inicial",
      exampleCaption: "Bienestar integral y control preventivo en espacio clínico",
      unit: "Indicadores de bienestar",
      mode: "goniometer",
      arcs: { start: 45, mid: 78, goal: 95 },
      metrics: [
        { label: "Tensión muscular", value: "Alta a baja", note: "Descarga y relajación" },
        { label: "Cuidado de pies", value: "Integral", note: "Exfoliación e hidratación" },
        { label: "Signos vitales", value: "4 controles", note: "Presión, SpO2, peso y temp." },
      ],
    },
    {
      id: "derecho-medico",
      label: "Asesoría en Salud y Derecho Médico",
      services: [
        "Asesoría en Salud y Derecho Médico",
        "Revisión de Historia Clínica y Concepto Técnico",
        "Orientación en Rehabilitación (EPS / ARL / FOMAG / SOAT)",
      ],
      title: "Asesoría en salud, revisión de historia clínica, conceptos técnicos y derechos del paciente",
      description:
        "Orientación profesional con Magíster en Derecho Médico (Universidad Santiago de Cali) en procesos de rehabilitación, historia clínica, conceptos fisioterapéuticos y derechos ante EPS, ARL, FOMAG y SOAT.",
      meta: "Presencial en consultorio o virtual · Respaldo ético y técnico-legal",
      cta: "Agendar asesoría en Derecho Médico",
      defaultModality: "Consultorio",
      recommendedPlanId: "ruta-derecho",
      exampleCaption: "Etapas documentales de orientación técnico-legal en salud",
      unit: "Etapas documentales",
      mode: "legal",
      arcs: { start: 40, mid: 70, goal: 100 },
      metrics: [
        { label: "Historia clínica", value: "Etapa 1", note: "Revisión técnica" },
        { label: "Concepto funcional", value: "Etapa 2", note: "Soporte fisioterapéutico" },
        { label: "Derechos en salud", value: "Etapa 3", note: "Ruta de seguimiento" },
      ],
    },
  ],

  plans: [
    {
      id: "valoracion-inicial",
      name: "Valoración inicial",
      meta: "1 sesión · 50 min",
      duration: 50,
      description:
        "Examen físico, medición de rangos de movimiento, historia clínica y definición de metas claras.",
      isLegal: false,
    },
    {
      id: "plan-alivio",
      name: "Plan Alivio y Control",
      meta: "5 sesiones · Control",
      duration: 50,
      description:
        "Indicado para lumbalgia, cervicalgia, túnel carpiano y sobrecarga laboral con reevaluación en la quinta sesión.",
      isLegal: false,
    },
    {
      id: "plan-integral",
      name: "Plan Rehabilitación Integral",
      meta: "10 sesiones · Meta",
      duration: 50,
      description:
        "Recuperación postoperatoria, trauma por accidente vial (SOAT) o rehabilitación domiciliaria continua.",
      isLegal: false,
    },
    {
      id: "sesion-individual",
      name: "Sesión individual / Servicio puntual",
      meta: "1 cita · Según servicio",
      duration: 50,
      description:
        "Ideal para masajes terapéuticos, Spa de Pies, Día de SPA, depilación con cera, toma de signos vitales o clase de flexibilidad.",
      isLegal: false,
    },
    {
      id: "ruta-derecho",
      name: "Ruta de Derecho Médico",
      meta: "45 min · Por etapas",
      duration: 45,
      description:
        "Revisión de historia clínica, concepto técnico fisioterapéutico y orientación sobre derechos en rehabilitación ante EPS, ARL o SOAT.",
      isLegal: true,
    },
  ],
};

const state = {
  selectedReasonId: CLINIC_CONFIG.reasons[0].id,
  selectedServiceName: CLINIC_CONFIG.reasons[0].services[0],
  selectedPlanId: "plan-alivio",
  selectedCoverage: "Particular",
  selectedModality: "Consultorio",
  viewYear: null,
  viewMonth: null,
  selectedDate: null,
  selectedTime: null,
  appointments: [],
  lastConfirmed: null,
  remoteBusyByMonth: {}, // { "YYYY-MM": { "YYYY-MM-DD": ["09:00", ...] } }
  loadedMonths: new Set(),
  isLoadingCalendar: false,
  isSubmitting: false,
};

const MONTHS_ES = [
  "enero", "febrero", "marzo", "abril", "mayo", "junio",
  "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre",
];

const WEEKDAYS_ES = [
  "domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado",
];

/* ==========================================================================
   Utilidades
   ========================================================================== */

function getTodayDateOnly() {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

function toISODate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function parseISODate(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function formatLongDate(iso) {
  const d = parseISODate(iso);
  return `${capitalize(WEEKDAYS_ES[d.getDay()])} ${d.getDate()} de ${MONTHS_ES[d.getMonth()]} de ${d.getFullYear()}`;
}

function formatShortDate(iso) {
  const d = parseISODate(iso);
  return `${capitalize(WEEKDAYS_ES[d.getDay()])} ${d.getDate()} de ${MONTHS_ES[d.getMonth()]}`;
}

function formatTime12h(time24) {
  const [hStr, mStr] = time24.split(":");
  const h = Number(hStr);
  const period = h >= 12 ? "p. m." : "a. m.";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${mStr} ${period}`;
}

function escapeHTML(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getReason(id) {
  return CLINIC_CONFIG.reasons.find((r) => r.id === id) || CLINIC_CONFIG.reasons[0];
}

function getPlan(id) {
  return CLINIC_CONFIG.plans.find((p) => p.id === id) || CLINIC_CONFIG.plans[0];
}

/* ==========================================================================
   Persistencia local de citas
   ========================================================================== */

function loadAppointments() {
  try {
    const raw = localStorage.getItem(CLINIC_CONFIG.storageKey);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveAppointments(list) {
  state.appointments = list;
  try {
    localStorage.setItem(CLINIC_CONFIG.storageKey, JSON.stringify(list));
  } catch {
    // Mantiene estado en memoria si storage no está disponible
  }
  updateAppointmentsBadge();
}

function getBookedTimesForDate(isoDate) {
  const localTimes = state.appointments
    .filter((a) => a.date === isoDate && a.status !== "cancelled")
    .map((a) => a.time);

  const monthKey = isoDate.slice(0, 7);
  const remoteMonth = state.remoteBusyByMonth[monthKey] || {};
  const remoteTimes = Array.isArray(remoteMonth[isoDate]) ? remoteMonth[isoDate] : [];

  return new Set([...localTimes, ...remoteTimes]);
}

/* ==========================================================================
   Sincronización en tiempo real con Google Calendar (Apps Script Web App)
   ========================================================================== */

function hasGoogleCalendarSync() {
  return Boolean(CLINIC_CONFIG.googleCalendarApiUrl && CLINIC_CONFIG.googleCalendarApiUrl.trim());
}

function updateSyncStatusBadge(status, text) {
  const el = document.getElementById("calendar-sync-status");
  if (!el) return;
  el.textContent = text;
  el.className = `sync-status sync-status--${status}`;
}

async function fetchRemoteBusyForMonth(year, monthIndex, force = false) {
  if (!hasGoogleCalendarSync()) {
    updateSyncStatusBadge("local", "Agenda lista · Confirmación directa por WhatsApp");
    return;
  }

  const monthNum = monthIndex + 1;
  const monthKey = `${year}-${String(monthNum).padStart(2, "0")}`;
  if (!force && state.loadedMonths.has(monthKey)) return;

  state.isLoadingCalendar = true;
  updateSyncStatusBadge("loading", "Sincronizando disponibilidad con Google Calendar…");

  try {
    const url = `${CLINIC_CONFIG.googleCalendarApiUrl}?action=busy&year=${year}&month=${monthNum}`;
    const res = await fetch(url, { method: "GET" });
    const data = await res.json();
    if (data && data.ok && data.busy) {
      state.remoteBusyByMonth[monthKey] = data.busy;
      state.loadedMonths.add(monthKey);
      updateSyncStatusBadge("live", "Sincronizado en tiempo real con Google Calendar");
    } else {
      updateSyncStatusBadge("warn", "No se pudo verificar Google Calendar; intenta recargar");
    }
  } catch {
    updateSyncStatusBadge("warn", "Sin conexión con Google Calendar; confirmaremos por WhatsApp");
  } finally {
    state.isLoadingCalendar = false;
    renderCalendar();
    renderTimeSlots();
    updateNextSlotCard();
  }
}

async function createGoogleCalendarBooking(appt) {
  if (!hasGoogleCalendarSync()) {
    return { ok: true, localOnly: true };
  }

  const res = await fetch(CLINIC_CONFIG.googleCalendarApiUrl, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({
      action: "book",
      code: appt.code,
      date: appt.date,
      time: appt.time,
      duration: appt.duration,
      reasonLabel: appt.reasonLabel,
      planName: appt.planName,
      modality: appt.modality,
      patientName: appt.patientName,
      patientPhone: appt.patientPhone,
      notes: appt.notes,
    }),
  });
  return res.json();
}

async function cancelGoogleCalendarBooking(appt) {
  if (!hasGoogleCalendarSync() || !appt.eventId) return;
  try {
    await fetch(CLINIC_CONFIG.googleCalendarApiUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        action: "cancel",
        eventId: appt.eventId,
        code: appt.code,
      }),
    });
  } catch {
    // Si falla la red, el usuario igual puede avisar por WhatsApp
  }
}

/* ==========================================================================
   Disponibilidad de horarios
   ========================================================================== */

function getDaySlotGroups(isoDate) {
  const dow = parseISODate(isoDate).getDay();
  if (dow === 0) return { morning: [], afternoon: [] };

  const base = dow === 6 ? CLINIC_CONFIG.schedule.saturday : CLINIC_CONFIG.schedule.weekday;
  const now = new Date();
  const isToday = isoDate === toISODate(now);

  const filterPast = (slot) => {
    if (!isToday) return true;
    const [h, m] = slot.split(":").map(Number);
    const dt = new Date(now.getFullYear(), now.getMonth(), now.getDate(), h, m);
    return dt.getTime() - now.getTime() >= 60 * 60 * 1000;
  };

  return {
    morning: base.morning.filter(filterPast),
    afternoon: base.afternoon.filter(filterPast),
  };
}

function getAvailableSlotsForDate(isoDate) {
  const { morning, afternoon } = getDaySlotGroups(isoDate);
  const booked = getBookedTimesForDate(isoDate);
  return [...morning, ...afternoon].filter((t) => !booked.has(t));
}

function findNextAvailableSlot() {
  const cursor = getTodayDateOnly();
  for (let i = 0; i < 60; i++) {
    const iso = toISODate(cursor);
    const slots = getAvailableSlotsForDate(iso);
    if (slots.length > 0) return { date: iso, time: slots[0] };
    cursor.setDate(cursor.getDate() + 1);
  }
  return null;
}

/* ==========================================================================
   Selector de motivos y Planes con arco goniométrico
   ========================================================================== */

function renderReasonTabs() {
  const tabsEl = document.getElementById("reason-tabs");
  const selectEl = document.getElementById("booking-reason");

  tabsEl.innerHTML = CLINIC_CONFIG.reasons
    .map((r) => {
      const active = r.id === state.selectedReasonId;
      return `
        <button
          type="button"
          role="tab"
          aria-selected="${active ? "true" : "false"}"
          class="reason-tab ${active ? "is-active" : ""}"
          data-reason-id="${r.id}"
        >
          ${escapeHTML(r.label)}
        </button>
      `;
    })
    .join("");

  selectEl.innerHTML = CLINIC_CONFIG.reasons
    .map((r) => `<option value="${r.id}">${escapeHTML(r.label)}</option>`)
    .join("");
  selectEl.value = state.selectedReasonId;

  tabsEl.querySelectorAll("[data-reason-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectReason(btn.getAttribute("data-reason-id"), true);
    });
  });

  renderReasonDetails();
}

function renderServiceOptions() {
  const reason = getReason(state.selectedReasonId);
  const selectEl = document.getElementById("booking-service");
  if (!selectEl) return;
  const list = reason.services || [reason.label];
  if (!list.includes(state.selectedServiceName)) {
    state.selectedServiceName = list[0];
  }
  selectEl.innerHTML = list
    .map((s) => `<option value="${escapeHTML(s)}">${escapeHTML(s)}</option>`)
    .join("");
  selectEl.value = state.selectedServiceName;
}

function selectReason(reasonId, syncDefaults = false) {
  state.selectedReasonId = reasonId;
  const reason = getReason(reasonId);
  state.selectedServiceName = (reason.services && reason.services[0]) || reason.label;

  if (syncDefaults) {
    state.selectedPlanId = reason.id === "bienestar-spa" ? "sesion-individual" : reason.recommendedPlanId;
    setModality(reason.defaultModality);
  }

  document.getElementById("booking-reason").value = state.selectedReasonId;
  renderServiceOptions();
  document.getElementById("booking-plan").value = state.selectedPlanId;

  document.querySelectorAll("[data-reason-id]").forEach((btn) => {
    const active = btn.getAttribute("data-reason-id") === reasonId;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-selected", active ? "true" : "false");
  });

  renderReasonDetails();
  renderPlans();
  renderGoniometer();
  updateSummary();
}

function renderReasonDetails() {
  const reason = getReason(state.selectedReasonId);
  document.getElementById("reason-title").textContent = reason.title;
  document.getElementById("reason-description").textContent = reason.description;
  document.getElementById("reason-meta").textContent = reason.meta;
  document.getElementById("btn-reason-book").textContent = reason.cta;

  const waBtn = document.getElementById("btn-reason-whatsapp");
  if (waBtn) {
    const msg = `Hola Dra. ${CLINIC_CONFIG.specialistName}, quiero consultar por WhatsApp sobre *${reason.label}* (${reason.defaultModality}) en AYA Profesionales de la Rehabilitación.`;
    waBtn.href = `https://wa.me/${CLINIC_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
  }
}

function renderGoniometer() {
  const reason = getReason(state.selectedReasonId);
  document.getElementById("plan-example-caption").textContent = reason.exampleCaption;
  document.getElementById("goniometer-unit").textContent = reason.unit;

  const isLegal = reason.mode === "legal";
  document.getElementById("goniometer-arc-view").hidden = isLegal;
  document.getElementById("goniometer-legend").hidden = isLegal;
  document.getElementById("legal-stages-view").hidden = !isLegal;

  if (!isLegal) {
    document.getElementById("arc-start").setAttribute("stroke-dasharray", `${reason.arcs.start} 100`);
    document.getElementById("arc-mid").setAttribute("stroke-dasharray", `${reason.arcs.mid} 100`);
    document.getElementById("arc-goal").setAttribute("stroke-dasharray", `${reason.arcs.goal} 100`);
  }

  reason.metrics.forEach((m, i) => {
    const idx = i + 1;
    document.getElementById(`metric-${idx}-label`).textContent = m.label;
    document.getElementById(`metric-${idx}-val`).textContent = m.value;
    document.getElementById(`metric-${idx}-note`).textContent = m.note;
  });
}

function renderPlans() {
  const listEl = document.getElementById("plan-list");
  const selectEl = document.getElementById("booking-plan");

  listEl.innerHTML = CLINIC_CONFIG.plans
    .map((p) => {
      const selected = p.id === state.selectedPlanId;
      return `
        <button
          type="button"
          class="plan-card ${p.isLegal ? "plan-card--legal" : ""} ${selected ? "is-selected" : ""}"
          data-plan-id="${p.id}"
          aria-pressed="${selected ? "true" : "false"}"
        >
          <span class="plan-card__head">
            <strong>${escapeHTML(p.name)}</strong>
            <span class="plan-card__meta tabular">${escapeHTML(p.meta)}</span>
          </span>
          <p>${escapeHTML(p.description)}</p>
        </button>
      `;
    })
    .join("");

  selectEl.innerHTML = CLINIC_CONFIG.plans
    .map((p) => `<option value="${p.id}">${escapeHTML(p.name)} (${escapeHTML(p.meta)})</option>`)
    .join("");
  selectEl.value = state.selectedPlanId;

  listEl.querySelectorAll("[data-plan-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.selectedPlanId = btn.getAttribute("data-plan-id");
      if (state.selectedPlanId === "ruta-derecho") {
        selectReason("derecho-medico", false);
      } else {
        renderPlans();
        updateSummary();
      }
      showBookingForm();
      document.getElementById("agendar").scrollIntoView({ behavior: "smooth" });
      showToast(`Plan seleccionado: ${getPlan(state.selectedPlanId).name}`);
    });
  });
}

function setModality(value) {
  state.selectedModality = value;
  const radio = document.querySelector(`input[name="modality"][value="${value}"]`);
  if (radio) radio.checked = true;
}

/* ==========================================================================
   Calendario y Horarios
   ========================================================================== */

function renderCalendar() {
  const daysEl = document.getElementById("calendar-days");
  const labelEl = document.getElementById("cal-month-label");
  const prevBtn = document.getElementById("cal-prev");

  const today = getTodayDateOnly();
  const firstOfMonth = new Date(state.viewYear, state.viewMonth, 1);
  const daysInMonth = new Date(state.viewYear, state.viewMonth + 1, 0).getDate();

  labelEl.textContent = `${capitalize(MONTHS_ES[state.viewMonth])} ${state.viewYear}`;
  prevBtn.disabled =
    state.viewYear < today.getFullYear() ||
    (state.viewYear === today.getFullYear() && state.viewMonth <= today.getMonth());

  const startOffset = (firstOfMonth.getDay() + 6) % 7;
  let html = "";
  for (let i = 0; i < startOffset; i++) {
    html += `<span class="cal-day cal-day--empty" aria-hidden="true"></span>`;
  }

  const todayISO = toISODate(today);

  for (let day = 1; day <= daysInMonth; day++) {
    const cellDate = new Date(state.viewYear, state.viewMonth, day);
    const iso = toISODate(cellDate);
    const isPast = cellDate < today;
    const avail = isPast ? 0 : getAvailableSlotsForDate(iso).length;
    const isDisabled = isPast || avail === 0;
    const isSelected = state.selectedDate === iso;
    const isToday = iso === todayISO;

    const classes = ["cal-day"];
    if (isToday) classes.push("is-today");
    if (isSelected) classes.push("is-selected");

    const aria = `${formatLongDate(iso)}, ${
      isDisabled ? "no disponible" : `${avail} horarios disponibles`
    }`;

    html += `
      <button
        type="button"
        class="${classes.join(" ")}"
        data-date="${iso}"
        aria-label="${escapeHTML(aria)}"
        aria-pressed="${isSelected ? "true" : "false"}"
        ${isDisabled ? "disabled" : ""}
      >
        ${day}
      </button>
    `;
  }

  daysEl.innerHTML = html;
  daysEl.querySelectorAll("button[data-date]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.selectedDate = btn.getAttribute("data-date");
      state.selectedTime = null;
      renderCalendar();
      renderTimeSlots();
      updateSummary();
    });
  });
}

function renderTimeSlots() {
  const titleEl = document.getElementById("slots-date-title");
  const countEl = document.getElementById("slots-availability-count");
  const container = document.getElementById("slots-container");

  if (!state.selectedDate) {
    titleEl.textContent = "Selecciona una fecha";
    countEl.textContent = "";
    container.innerHTML = `<div class="slots-empty">Elige un día disponible en el calendario para ver los horarios.</div>`;
    return;
  }

  titleEl.textContent = formatShortDate(state.selectedDate);
  const groups = getDaySlotGroups(state.selectedDate);
  const booked = getBookedTimesForDate(state.selectedDate);
  const all = [...groups.morning, ...groups.afternoon];
  const free = all.filter((t) => !booked.has(t));

  if (free.length === 0) {
    countEl.textContent = "Sin cupos disponibles";
    container.innerHTML = `<div class="slots-empty">No quedan horarios libres para esta fecha. Selecciona otro día.</div>`;
    return;
  }

  countEl.textContent = `${free.length} ${free.length === 1 ? "horario disponible" : "horarios disponibles"}`;

  if (state.selectedTime && (!all.includes(state.selectedTime) || booked.has(state.selectedTime))) {
    state.selectedTime = null;
  }

  const renderGroup = (label, times) => {
    if (times.length === 0) return "";
    return `
      <div class="slots-group">
        <p class="slots-group__label">${label}</p>
        <div class="slots-grid">
          ${times
            .map((t) => {
              const isBooked = booked.has(t);
              const isSelected = state.selectedTime === t;
              return `
                <button
                  type="button"
                  class="slot-btn ${isSelected ? "is-selected" : ""}"
                  data-time="${t}"
                  aria-pressed="${isSelected ? "true" : "false"}"
                  ${isBooked ? "disabled title='Horario reservado'" : ""}
                >
                  ${formatTime12h(t)}
                </button>
              `;
            })
            .join("")}
        </div>
      </div>
    `;
  };

  container.innerHTML = renderGroup("Mañana", groups.morning) + renderGroup("Tarde", groups.afternoon);

  container.querySelectorAll("button[data-time]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.selectedTime = btn.getAttribute("data-time");
      renderTimeSlots();
      updateSummary();
    });
  });
}

function updateSummary() {
  const plan = getPlan(state.selectedPlanId);

  document.getElementById("sum-reason-modality").textContent = `${state.selectedServiceName} · ${state.selectedModality}`;
  const datePart = state.selectedDate ? formatShortDate(state.selectedDate) : "Fecha por elegir";
  const timePart = state.selectedTime ? formatTime12h(state.selectedTime) : "horario por elegir";
  document.getElementById("sum-datetime").textContent =
    `${datePart}, ${timePart} · ${plan.name} · ${state.selectedCoverage}`;
}

function updateNextSlotCard() {
  const next = findNextAvailableSlot();
  const dateEl = document.getElementById("next-slot-date");
  const btn = document.getElementById("btn-quick-book");

  if (!next) {
    dateEl.textContent = "Consultar disponibilidad por WhatsApp";
    btn.disabled = true;
    return;
  }

  const todayISO = toISODate(getTodayDateOnly());
  const dateText = next.date === todayISO ? "Hoy" : formatShortDate(next.date);
  dateEl.textContent = `${dateText} · ${formatTime12h(next.time)}`;
  btn.disabled = false;

  btn.onclick = () => {
    const d = parseISODate(next.date);
    state.viewYear = d.getFullYear();
    state.viewMonth = d.getMonth();
    state.selectedDate = next.date;
    state.selectedTime = next.time;
    showBookingForm();
    renderCalendar();
    renderTimeSlots();
    updateSummary();
    document.getElementById("agendar").scrollIntoView({ behavior: "smooth" });
    showToast(`Turno preseleccionado: ${dateText} a las ${formatTime12h(next.time)}`);
  };
}

/* ==========================================================================
   Confirmación, WhatsApp e .ICS
   ========================================================================== */

function buildWhatsAppURL(appt) {
  const lines = [
    `Hola Dra. ${CLINIC_CONFIG.specialistName}, acabo de reservar una cita en *${CLINIC_CONFIG.brandName}*:`,
    ``,
    `*Código:* ${appt.code}`,
    `*Paciente:* ${appt.patientName}`,
    `*WhatsApp:* ${appt.patientPhone}`,
    `*Servicio:* ${appt.serviceName || appt.reasonLabel}`,
    `*Plan / Tipo:* ${appt.planName}`,
    `*Cobertura:* ${appt.coverage || "Particular"}`,
    `*Modalidad:* ${appt.modality}`,
    `*Fecha:* ${formatLongDate(appt.date)}`,
    `*Horario:* ${formatTime12h(appt.time)}`,
  ];
  if (appt.notes) lines.push(`*Notas:* ${appt.notes}`);
  lines.push(``, `Quedo atento(a) a la confirmación. Muchas gracias.`);
  return `https://wa.me/${CLINIC_CONFIG.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
}

function downloadICS(appt) {
  const [y, m, d] = appt.date.split("-").map(Number);
  const [hh, mm] = appt.time.split(":").map(Number);
  const start = new Date(y, m - 1, d, hh, mm);
  const end = new Date(start.getTime() + appt.duration * 60 * 1000);

  const fmt = (dt) => {
    const pad = (n) => String(n).padStart(2, "0");
    return `${dt.getFullYear()}${pad(dt.getMonth() + 1)}${pad(dt.getDate())}T${pad(dt.getHours())}${pad(dt.getMinutes())}00`;
  };

  const location =
    appt.modality === "Consultorio"
      ? CLINIC_CONFIG.address
      : `${appt.modality} — Buenaventura, Valle`;

  const description = [
    `Cita con ${CLINIC_CONFIG.specialistName} (${CLINIC_CONFIG.credentials})`,
    `Motivo: ${appt.reasonLabel}`,
    `Plan: ${appt.planName}`,
    `Modalidad: ${appt.modality}`,
    `Código: ${appt.code}`,
    `WhatsApp: ${CLINIC_CONFIG.phoneDisplay}`,
  ].join("\\n");

  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//AYA Profesionales de la Rehabilitacion//Agenda//ES",
    "BEGIN:VEVENT",
    `UID:${appt.code}@ayafisioterapeuta.coldesoft.com`,
    `DTSTAMP:${fmt(new Date())}`,
    `DTSTART:${fmt(start)}`,
    `DTEND:${fmt(end)}`,
    `SUMMARY:Cita Fisioterapia AYA — ${appt.reasonLabel}`,
    `DESCRIPTION:${description}`,
    `LOCATION:${location}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `cita-AYA-${appt.date}-${appt.time.replace(":", "")}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast("Archivo de calendario (.ics) descargado");
}

function generateBookingCode() {
  const year = new Date().getFullYear();
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `AYA-${year}-${rand}`;
}

function showBookingForm() {
  document.getElementById("booking-form").hidden = false;
  document.getElementById("booking-confirmation").hidden = true;
}

function showBookingConfirmation(appt) {
  state.lastConfirmed = appt;
  document.getElementById("booking-form").hidden = true;
  const conf = document.getElementById("booking-confirmation");
  conf.hidden = false;

  document.getElementById("conf-code").textContent = `CÓDIGO: ${appt.code}`;
  document.getElementById("conf-whatsapp-link").href = buildWhatsAppURL(appt);
  document.getElementById("conf-details").innerHTML = `
    <div><dt>Paciente</dt><dd>${escapeHTML(appt.patientName)}</dd></div>
    <div><dt>WhatsApp</dt><dd>${escapeHTML(appt.patientPhone)}</dd></div>
    <div><dt>Motivo</dt><dd>${escapeHTML(appt.reasonLabel)}</dd></div>
    <div><dt>Plan</dt><dd>${escapeHTML(appt.planName)}</dd></div>
    <div><dt>Modalidad</dt><dd>${escapeHTML(appt.modality)}</dd></div>
    <div><dt>Fecha y hora</dt><dd>${escapeHTML(formatShortDate(appt.date))}, ${escapeHTML(formatTime12h(appt.time))}</dd></div>
  `;

  conf.scrollIntoView({ behavior: "smooth", block: "start" });
}

async function handleBookingSubmit(event) {
  event.preventDefault();
  if (state.isSubmitting) return;

  const errorBox = document.getElementById("booking-error");
  errorBox.hidden = true;

  const showError = (msg) => {
    errorBox.textContent = msg;
    errorBox.hidden = false;
  };

  if (!state.selectedDate) return showError("Selecciona una fecha disponible en el calendario.");
  if (!state.selectedTime) return showError("Selecciona un horario disponible para tu cita.");

  if (getBookedTimesForDate(state.selectedDate).has(state.selectedTime)) {
    renderTimeSlots();
    return showError("Ese horario ya está reservado. Elige otro horario disponible.");
  }

  const name = document.getElementById("patient-name").value.trim();
  const phone = document.getElementById("patient-phone").value.trim();
  const notes = document.getElementById("patient-notes").value.trim();
  const consent = document.getElementById("patient-consent").checked;

  if (name.length < 3) {
    document.getElementById("patient-name").focus();
    return showError("Ingresa tu nombre completo.");
  }
  if (phone.replace(/\D/g, "").length < 7) {
    document.getElementById("patient-phone").focus();
    return showError("Ingresa un número de WhatsApp o celular válido.");
  }
  if (!consent) {
    document.getElementById("patient-consent").focus();
    return showError("Debes autorizar el uso de tus datos de contacto para gestionar la cita.");
  }

  const reason = getReason(state.selectedReasonId);
  const plan = getPlan(state.selectedPlanId);

  const appt = {
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    code: generateBookingCode(),
    reasonId: reason.id,
    reasonLabel: state.selectedServiceName || reason.label,
    serviceName: state.selectedServiceName || reason.label,
    planId: plan.id,
    planName: `${plan.name} (${state.selectedCoverage})`,
    coverage: state.selectedCoverage,
    duration: plan.duration,
    modality: state.selectedModality,
    date: state.selectedDate,
    time: state.selectedTime,
    patientName: name,
    patientPhone: phone,
    notes,
    status: "confirmed",
    eventId: null,
    syncedToGoogle: false,
    createdAt: new Date().toISOString(),
  };

  const submitBtn = document.getElementById("btn-submit-booking");
  const originalLabel = submitBtn.textContent;

  if (hasGoogleCalendarSync()) {
    state.isSubmitting = true;
    submitBtn.disabled = true;
    submitBtn.textContent = "Guardando en Google Calendar…";

    try {
      const result = await createGoogleCalendarBooking(appt);
      if (!result || !result.ok) {
        if (result && result.error === "SLOT_TAKEN") {
          const [y, m] = appt.date.split("-").map(Number);
          await fetchRemoteBusyForMonth(y, m - 1, true);
          return showError("Alguien acaba de reservar ese horario en Google Calendar. Por favor elige otro horario.");
        }
        return showError("No pudimos registrar la cita en Google Calendar en este momento. Intenta de nuevo o escríbenos por WhatsApp.");
      }

      appt.eventId = result.eventId || null;
      appt.syncedToGoogle = true;
      const monthKey = appt.date.slice(0, 7);
      if (!state.remoteBusyByMonth[monthKey]) state.remoteBusyByMonth[monthKey] = {};
      if (!state.remoteBusyByMonth[monthKey][appt.date]) state.remoteBusyByMonth[monthKey][appt.date] = [];
      state.remoteBusyByMonth[monthKey][appt.date].push(appt.time);
    } catch {
      return showError("Error de conexión con Google Calendar. Verifica tu internet e intenta nuevamente.");
    } finally {
      state.isSubmitting = false;
      submitBtn.disabled = false;
      submitBtn.textContent = originalLabel;
    }
  }

  saveAppointments([appt, ...state.appointments]);
  renderCalendar();
  renderTimeSlots();
  updateNextSlotCard();
  showBookingConfirmation(appt);
  showToast(appt.syncedToGoogle ? "Cita guardada en Google Calendar" : "Cita reservada correctamente");
}

/* ==========================================================================
   Modal Mis Citas
   ========================================================================== */

function updateAppointmentsBadge() {
  const count = state.appointments.filter((a) => a.status !== "cancelled").length;
  const badge = document.getElementById("appointments-count");
  badge.textContent = String(count);
  badge.hidden = count === 0;
}

function renderAppointmentsModal() {
  const listEl = document.getElementById("appointments-list");
  const active = state.appointments.filter((a) => a.status !== "cancelled");

  if (active.length === 0) {
    listEl.innerHTML = `
      <div class="empty-state">
        <p>Aún no tienes citas reservadas en este dispositivo.</p>
        <button type="button" class="btn btn--primary btn--sm" id="modal-go-book">Agendar mi primera cita</button>
      </div>
    `;
    document.getElementById("modal-go-book").addEventListener("click", () => {
      closeAppointmentsModal();
      document.getElementById("agendar").scrollIntoView({ behavior: "smooth" });
    });
    return;
  }

  listEl.innerHTML = active
    .map(
      (a) => `
      <article class="appointment-item">
        <div class="appointment-item__top">
          <span class="appointment-item__code tabular">${escapeHTML(a.code)}</span>
          <span class="appointment-item__modality">${escapeHTML(a.modality)} · ${a.duration} min</span>
        </div>
        <h4>${escapeHTML(a.reasonLabel)} — ${escapeHTML(a.planName)}</h4>
        <p class="appointment-item__meta">
          <strong>${escapeHTML(formatLongDate(a.date))}</strong> a las <strong>${escapeHTML(formatTime12h(a.time))}</strong><br />
          Paciente: ${escapeHTML(a.patientName)} (${escapeHTML(a.patientPhone)})
        </p>
        <div class="appointment-item__actions">
          <a href="${buildWhatsAppURL(a)}" target="_blank" rel="noopener noreferrer" class="btn btn--whatsapp btn--xs">WhatsApp</a>
          <button type="button" class="btn btn--outline btn--xs" data-ics-id="${a.id}">Calendario (.ics)</button>
          <button type="button" class="btn btn--danger-ghost btn--xs" data-cancel-id="${a.id}">Cancelar cita</button>
        </div>
      </article>
    `
    )
    .join("");

  listEl.querySelectorAll("[data-ics-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const appt = state.appointments.find((a) => a.id === btn.getAttribute("data-ics-id"));
      if (appt) downloadICS(appt);
    });
  });

  listEl.querySelectorAll("[data-cancel-id]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const id = btn.getAttribute("data-cancel-id");
      const target = state.appointments.find((a) => a.id === id);
      if (target && target.eventId) {
        btn.disabled = true;
        btn.textContent = "Cancelando…";
        await cancelGoogleCalendarBooking(target);
        const monthKey = target.date.slice(0, 7);
        if (state.remoteBusyByMonth[monthKey] && state.remoteBusyByMonth[monthKey][target.date]) {
          state.remoteBusyByMonth[monthKey][target.date] = state.remoteBusyByMonth[monthKey][target.date].filter(
            (t) => t !== target.time
          );
        }
      }
      saveAppointments(state.appointments.filter((a) => a.id !== id));
      if (state.lastConfirmed && state.lastConfirmed.id === id) {
        state.lastConfirmed = null;
        state.selectedTime = null;
        showBookingForm();
        updateSummary();
      }
      renderAppointmentsModal();
      renderCalendar();
      renderTimeSlots();
      updateNextSlotCard();
      showToast("Cita cancelada y horario liberado");
    });
  });
}

function openAppointmentsModal() {
  renderAppointmentsModal();
  document.getElementById("appointments-modal").hidden = false;
  document.body.style.overflow = "hidden";
}

function closeAppointmentsModal() {
  document.getElementById("appointments-modal").hidden = true;
  document.body.style.overflow = "";
}

/* ==========================================================================
   Toast y Navegación
   ========================================================================== */

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.hidden = true;
  }, 3200);
}

function setupNavigation() {
  const header = document.getElementById("header");
  const toggle = document.getElementById("menu-toggle");
  const drawer = document.getElementById("mobile-drawer");

  window.addEventListener("scroll", () => {
    header.classList.toggle("is-scrolled", window.scrollY > 10);
  }, { passive: true });

  toggle.addEventListener("click", () => {
    const expanded = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!expanded));
    drawer.hidden = expanded;
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false");
      drawer.hidden = true;
    });
  });
}

/* ==========================================================================
   Inicialización
   ========================================================================== */

function init() {
  document.getElementById("current-year").textContent = String(new Date().getFullYear());

  state.appointments = loadAppointments();
  updateAppointmentsBadge();
  setupNavigation();
  renderReasonTabs();
  renderServiceOptions();
  renderPlans();
  renderGoniometer();

  const next = findNextAvailableSlot();
  if (next) {
    const d = parseISODate(next.date);
    state.viewYear = d.getFullYear();
    state.viewMonth = d.getMonth();
    state.selectedDate = next.date;
  } else {
    const today = getTodayDateOnly();
    state.viewYear = today.getFullYear();
    state.viewMonth = today.getMonth();
  }

  renderCalendar();
  renderTimeSlots();
  updateSummary();
  updateNextSlotCard();
  fetchRemoteBusyForMonth(state.viewYear, state.viewMonth);

  document.getElementById("btn-reason-book").addEventListener("click", () => {
    showBookingForm();
    document.getElementById("agendar").scrollIntoView({ behavior: "smooth" });
  });

  document.getElementById("booking-reason").addEventListener("change", (e) => {
    selectReason(e.target.value, true);
  });

  document.getElementById("booking-service").addEventListener("change", (e) => {
    state.selectedServiceName = e.target.value;
    updateSummary();
  });

  document.getElementById("booking-coverage").addEventListener("change", (e) => {
    state.selectedCoverage = e.target.value;
    updateSummary();
  });

  document.querySelectorAll("[data-book-reason]").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectReason(btn.getAttribute("data-book-reason"), true);
      showBookingForm();
      document.getElementById("agendar").scrollIntoView({ behavior: "smooth" });
      showToast(`Categoría seleccionada: ${getReason(state.selectedReasonId).label}`);
    });
  });

  document.getElementById("booking-plan").addEventListener("change", (e) => {
    state.selectedPlanId = e.target.value;
    renderPlans();
    updateSummary();
  });

  document.querySelectorAll('input[name="modality"]').forEach((radio) => {
    radio.addEventListener("change", (e) => {
      state.selectedModality = e.target.value;
      updateSummary();
    });
  });

  document.getElementById("cal-prev").addEventListener("click", () => {
    state.viewMonth -= 1;
    if (state.viewMonth < 0) {
      state.viewMonth = 11;
      state.viewYear -= 1;
    }
    renderCalendar();
    fetchRemoteBusyForMonth(state.viewYear, state.viewMonth);
  });

  document.getElementById("cal-next").addEventListener("click", () => {
    state.viewMonth += 1;
    if (state.viewMonth > 11) {
      state.viewMonth = 0;
      state.viewYear += 1;
    }
    renderCalendar();
    fetchRemoteBusyForMonth(state.viewYear, state.viewMonth);
  });

  document.getElementById("booking-form").addEventListener("submit", handleBookingSubmit);

  document.getElementById("conf-download-ics").addEventListener("click", () => {
    if (state.lastConfirmed) downloadICS(state.lastConfirmed);
  });

  document.getElementById("conf-new-booking").addEventListener("click", () => {
    document.getElementById("booking-form").reset();
    document.getElementById("booking-reason").value = state.selectedReasonId;
    document.getElementById("booking-plan").value = state.selectedPlanId;
    setModality(state.selectedModality);
    state.selectedTime = null;
    showBookingForm();
    renderCalendar();
    renderTimeSlots();
    updateSummary();
  });

  document.getElementById("conf-view-all").addEventListener("click", openAppointmentsModal);
  document.getElementById("btn-open-appointments").addEventListener("click", openAppointmentsModal);
  document.getElementById("btn-open-appointments-mobile").addEventListener("click", () => {
    document.getElementById("menu-toggle").setAttribute("aria-expanded", "false");
    document.getElementById("mobile-drawer").hidden = true;
    openAppointmentsModal();
  });
  document.getElementById("btn-close-modal").addEventListener("click", closeAppointmentsModal);
  document.getElementById("appointments-modal").addEventListener("click", (e) => {
    if (e.target.id === "appointments-modal") closeAppointmentsModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAppointmentsModal();
  });
}

document.addEventListener("DOMContentLoaded", init);
