console.log("START");
const API_URL = "https://script.google.com/macros/s/AKfycbz5BDZ8mpU7deVfrkUlU4Q5rwBMIRkzEPe4z1s70Ieq6dSEw8BV7lyE0tWwz3695VHOcg/exec";
const CACHE_KEY = "echoQuestionnaireDraftV2";
const QUESTIONS_KEY = "echoQuestionnaireQuestionsV2";
const QUEUE_KEY = "echoQuestionnaireQueueV2";
const RETRY_BASE_MS = 5000;

const state = {
  questions: [],
  options: [],
  answers: {},
  zelfprofielAnswers: {},
  respondentName: "",
  submissionId: null,
  currentIndex: 0,
  submittedId: null,
  sending: false,
  startingZelfprofiel: false,
  formLoaded: false,
  retryTimer: null,
  loading: true
};

const el = {
  intro: document.getElementById("intro"),
  questionnaire: document.getElementById("questionnaire"),
  completion: document.getElementById("completion"),
  zelfprofielContainer: document.getElementById("zelfprofiel-container"),
  introValidation: document.getElementById("intro-validation-message"),
  introSyncBanner: document.getElementById("intro-sync-banner"),
  introSyncTitle: document.getElementById("intro-sync-title"),
  introSyncWarning: document.getElementById("intro-sync-warning"),
  start: document.getElementById("start-button"),
  restart: document.getElementById("restart-button"),
  restartDialog: document.getElementById("restart-dialog"),
  cancelRestart: document.getElementById("cancel-restart-button"),
  confirmRestart: document.getElementById("confirm-restart-button"),
  count: document.getElementById("question-count"),
  progressLabel: document.getElementById("progress-label"),
  progressPercent: document.getElementById("progress-percent"),
  progressFill: document.getElementById("progress-fill"),
  questionText: document.getElementById("question-text"),
  answerList: document.getElementById("answer-list"),
  validation: document.getElementById("validation-message"),
  previous: document.getElementById("previous-button"),
  next: document.getElementById("next-button"),
  saveIndicator: document.getElementById("save-indicator"),
  saveStatus: document.getElementById("save-status"),
  syncBanner: document.getElementById("sync-banner"),
  syncTitle: document.getElementById("sync-title"),
  syncWarning: document.getElementById("sync-warning"),
  deliveryStatus: document.getElementById("delivery-status"),
  deliveryText: document.getElementById("delivery-text"),
  edit: document.getElementById("edit-button"),
  introCopy: document.querySelector(".intro-copy")
};

function readJson(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch (error) {
    return fallback;
  }
}

function writeJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function createId() {
  if (crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function(character) {
    const random = Math.random() * 16 | 0;
    return (character === "x" ? random : (random & 3 | 8)).toString(16);
  });
}

function getOrCreateSubmissionId() {
  const cleanName = String(state.respondentName || "").trim().slice(0, 100);
  if (state.submissionId && state.submissionId.startsWith(cleanName + "_")) {
    return state.submissionId;
  }
  const existingUuid = state.submissionId && state.submissionId.includes("_")
    ? state.submissionId.slice(state.submissionId.lastIndexOf("_") + 1)
    : createId();
  state.submissionId = cleanName + "_" + existingUuid;
  saveDraft();
  return state.submissionId;
}

function hasPendingSync() {
  return state.sending || getQueue().length > 0;
}

function updateSyncUi() {
  if (!el.syncBanner) return;
  const pending = hasPendingSync();
  if (!state.submittedId && !pending) {
    el.syncBanner.classList.add("hidden");
    return;
  }
  el.syncBanner.classList.remove("hidden");
  if (pending) {
    el.syncBanner.classList.remove("is-done");
    el.syncTitle.textContent = "Synchroniseren met de server…";
    el.syncWarning.textContent = "Sluit dit venster of tabblad niet totdat het synchroniseren is voltooid.";
  } else {
    el.syncBanner.classList.add("is-done");
    el.syncTitle.textContent = "Synchronisatie voltooid";
    el.syncWarning.textContent = "Je antwoorden zijn opgeslagen. Je kunt deze pagina veilig sluiten.";
  }
}

function saveDraft() {
  writeJson(CACHE_KEY, {
    respondentName: state.respondentName,
    submissionId: state.submissionId,
    zelfprofielAnswers: state.zelfprofielAnswers,
    answers: state.answers,
    currentIndex: state.currentIndex,
    updatedAt: new Date().toISOString()
  });
  if (el.saveStatus) {
    el.saveStatus.textContent = "Op dit toestel bewaard";
  }
  if (el.saveIndicator) {
    el.saveIndicator.classList.add("saved");
  }
}

function loadDraft() {
  const draft = readJson(CACHE_KEY, null);
  if (!draft) {
    return;
  }
  state.respondentName = String(draft.respondentName || "");
  state.submissionId = draft.submissionId ? String(draft.submissionId) : null;
  if (draft.zelfprofielAnswers && typeof draft.zelfprofielAnswers === "object") {
    state.zelfprofielAnswers = draft.zelfprofielAnswers;
  }
  if (draft.answers && typeof draft.answers === "object") {
    state.answers = draft.answers;
  }
  state.currentIndex = Math.max(0, Number(draft.currentIndex) || 0);
}

/* =========================================================
   ZELFPROFIEL EMBEDDED FORM LOADING, PREFILL & VALIDATION
   ========================================================= */

function getZelfprofielForm() {
  return el.zelfprofielContainer ? el.zelfprofielContainer.querySelector("form") : null;
}

function getNameField(form) {
  if (!form) return null;
  return (
    form.querySelector("#respondent-name") ||
    form.querySelector('[name="naam"]') ||
    form.querySelector('[name="respondentName"]') ||
    form.querySelector('input[type="text"]')
  );
}

function collectZelfprofielFormValues() {
  const form = getZelfprofielForm();
  if (!form) {
    return Object.assign({}, state.zelfprofielAnswers);
  }
  const values = {};
  const fields = Array.from(form.querySelectorAll("input, textarea, select"));
  fields.forEach(function(field) {
    if (!field.name || field.disabled) return;
    if (field.type === "radio") {
      if (field.checked) {
        values[field.name] = field.value;
      } else if (!(field.name in values)) {
        values[field.name] = "";
      }
    } else if (field.type === "checkbox") {
      values[field.name] = field.checked ? (field.value || "Ja") : "";
    } else {
      values[field.name] = field.value;
    }
  });
  return values;
}

function collectZelfprofielOrderedFields() {
  const form = getZelfprofielForm();
  if (!form) return [];
  const seen = new Set();
  const ordered = [];
  const fields = Array.from(form.querySelectorAll("input, textarea, select"));

  fields.forEach(function(field) {
    if (!field.name || field.disabled || seen.has(field.name)) return;
    seen.add(field.name);

    let label = field.dataset.label || "";
    if (!label && field.id) {
      const labelEl = form.querySelector('label[for="' + CSS.escape(field.id) + '"]');
      if (labelEl) {
        label = labelEl.textContent.trim();
      }
    }
    if (!label) {
      const row = field.closest("tr");
      if (row) {
        const firstCell = row.querySelector("td, th");
        if (firstCell) {
          label = firstCell.textContent.trim();
        }
      }
    }
    if (!label) {
      label = field.name;
    }

    let value = "";
    if (field.type === "radio") {
      const checked = form.querySelector('input[type="radio"][name="' + CSS.escape(field.name) + '"]:checked');
      value = checked ? checked.value : "";
    } else if (field.type === "checkbox") {
      value = field.checked ? (field.value || "Ja") : "";
    } else {
      value = String(field.value || "").trim();
    }

    ordered.push({
      name: field.name,
      label: label,
      value: value
    });
  });

  return ordered;
}

function applyZelfprofielPrefill() {
  const form = getZelfprofielForm();
  if (!form) return;

  const saved = state.zelfprofielAnswers || {};
  const fields = Array.from(form.querySelectorAll("input, textarea, select"));

  fields.forEach(function(field) {
    if (!field.name || !(field.name in saved)) return;
    const savedValue = saved[field.name];
    if (field.type === "radio") {
      field.checked = String(savedValue) === field.value;
    } else if (field.type === "checkbox") {
      field.checked = Boolean(savedValue);
    } else {
      field.value = savedValue ?? "";
    }
  });

  const nameField = getNameField(form);
  if (nameField) {
    if (!nameField.value.trim() && state.respondentName) {
      nameField.value = state.respondentName;
    } else if (nameField.value.trim()) {
      state.respondentName = nameField.value.trim();
    }
  }
}

function clearFieldInvalidState(field) {
  field.classList.remove("field-invalid");
  const row = field.closest("tr");
  if (row) {
    row.classList.remove("field-invalid");
  }
}

function handleZelfprofielInput(event) {
  const target = event.target;
  if (!target || !target.name) return;

  clearFieldInvalidState(target);
  if (el.introValidation) {
    el.introValidation.textContent = "";
  }

  const form = getZelfprofielForm();
  const nameField = getNameField(form);
  if (nameField && target === nameField) {
    state.respondentName = nameField.value.trim();
  }

  state.zelfprofielAnswers = collectZelfprofielFormValues();
  saveDraft();
}

function bindZelfprofielEvents() {
  const form = getZelfprofielForm();
  if (!form) return;
  form.addEventListener("input", handleZelfprofielInput);
  form.addEventListener("change", handleZelfprofielInput);
  form.addEventListener("submit", function(event) {
    event.preventDefault();
    startQuestionnaire();
  });
}

async function loadZelfprofielForm() {
  if (!el.zelfprofielContainer) return;

  const remoteUrl = el.zelfprofielContainer.dataset.formUrl ||
    "https://echoclientenportaal.github.io/echocoaching/form.html";
  const localUrl = "form.html?v=" + Date.now();
  const candidates = [localUrl, remoteUrl];

  let html = "";
  for (let i = 0; i < candidates.length; i++) {
    try {
      const response = await fetch(candidates[i], { cache: "no-cache" });
      if (response.ok) {
        html = await response.text();
        if (html && html.trim()) {
          break;
        }
      }
    } catch (error) {
      // Try next URL candidate
    }
  }

  if (!html || !html.trim()) {
    el.zelfprofielContainer.innerHTML =
      '<p class="validation-message">Het formulier kon niet worden geladen (' + remoteUrl + '). Controleer je internetverbinding en vernieuw de pagina.</p>';
    el.start.disabled = true;
    return;
  }

  const parsed = new DOMParser().parseFromString(html, "text/html");
  const extractedForm = parsed.querySelector("form");

  if (extractedForm) {
    el.zelfprofielContainer.innerHTML = "";
    el.zelfprofielContainer.appendChild(document.importNode(extractedForm, true));
  } else {
    el.zelfprofielContainer.innerHTML = html;
  }

  state.formLoaded = true;
  applyZelfprofielPrefill();
  bindZelfprofielEvents();
  saveDraft();
}

function validateZelfprofielForm() {
  const form = getZelfprofielForm();
  if (!form) {
    return { valid: false, message: "Het formulier is nog niet geladen." };
  }

  form.querySelectorAll(".field-invalid").forEach(function(node) {
    node.classList.remove("field-invalid");
  });

  const nameField = getNameField(form);
  if (!nameField || !nameField.value.trim()) {
    if (nameField) {
      nameField.classList.add("field-invalid");
      nameField.focus();
      nameField.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    return { valid: false, message: "Vul eerst je naam in om te starten." };
  }

  const requiredFields = Array.from(form.querySelectorAll("[required]"));
  const checkedRadioGroups = new Set();

  for (let i = 0; i < requiredFields.length; i++) {
    const field = requiredFields[i];
    if (field.disabled) continue;

    if (field.type === "radio") {
      if (checkedRadioGroups.has(field.name)) continue;
      checkedRadioGroups.add(field.name);
      const anyChecked = form.querySelector('input[type="radio"][name="' + CSS.escape(field.name) + '"]:checked');
      if (!anyChecked) {
        const row = field.closest("tr");
        if (row) {
          row.classList.add("field-invalid");
        }
        field.focus();
        field.scrollIntoView({ behavior: "smooth", block: "center" });
        return {
          valid: false,
          message: "Vul alle velden en keuzerondjes in voordat je doorgaat naar de vragenlijst."
        };
      }
    } else if (field.type === "checkbox") {
      if (!field.checked) {
        field.classList.add("field-invalid");
        field.focus();
        field.scrollIntoView({ behavior: "smooth", block: "center" });
        return {
          valid: false,
          message: "Vul alle verplichte velden in voordat je doorgaat naar de vragenlijst."
        };
      }
    } else {
      if (!String(field.value || "").trim()) {
        field.classList.add("field-invalid");
        field.focus();
        field.scrollIntoView({ behavior: "smooth", block: "center" });
        return {
          valid: false,
          message: "Vul alle vragen van het zelfprofiel in voordat je de vragenlijst start."
        };
      }
    }
  }

  return { valid: true };
}

function setIntroSyncBanner(visible, isDone, title, warning) {
  if (!el.introSyncBanner) return;
  if (!visible) {
    el.introSyncBanner.classList.add("hidden");
    return;
  }
  el.introSyncBanner.classList.remove("hidden");
  el.introSyncBanner.classList.toggle("is-done", Boolean(isDone));
  if (el.introSyncTitle) el.introSyncTitle.textContent = title || "";
  if (el.introSyncWarning) el.introSyncWarning.textContent = warning || "";
}

async function postZelfprofielToSheet(payload) {
  if (!API_URL || API_URL.includes("PASTE_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE")) {
    throw new Error("API_URL_NOT_CONFIGURED");
  }
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8"
      },
      body: JSON.stringify(payload),
      redirect: "follow"
    });
    const result = await response.json();
    if (result && result.success === true) {
      return result;
    }
    throw new Error(result && result.error ? result.error : "SERVER_REJECTED");
  } catch (error) {
    const status = await jsonpRequest({
      action: "status_zelfprofiel",
      submissionId: payload.submissionId
    });
    if (status && status.success === true && status.received === true) {
      return {
        success: true,
        duplicate: true,
        submissionId: payload.submissionId
      };
    }
    throw error;
  }
}

/* =========================================================
   SENSORY QUESTIONNAIRE DATA & NAVIGATION
   ========================================================= */

function saveCachedQuestions() {
  writeJson(QUESTIONS_KEY, {
    questions: state.questions,
    options: state.options,
    updatedAt: new Date().toISOString()
  });
}

function validateQuestionData(data) {
  if (!data || data.success !== true || !Array.isArray(data.questions)) {
    throw new Error("Ongeldige vragenlijst ontvangen.");
  }
  const ids = new Set();
  data.questions.forEach(function(question) {
    if (!Number.isSafeInteger(Number(question.id)) || Number(question.id) < 1 || !String(question.text || "").trim()) {
      throw new Error("Een vraag bevat ongeldige gegevens.");
    }
    if (ids.has(Number(question.id))) {
      throw new Error("De vragenlijst bevat dubbele vraagnummers.");
    }
    ids.add(Number(question.id));
  });
  if (data.questions.length === 0) {
    throw new Error("Er zijn momenteel geen vragen beschikbaar.");
  }
  if (!Array.isArray(data.options) || data.options.length === 0) {
    throw new Error("Geen antwoordmogelijkheden ontvangen.");
  }
  const optionValues = new Set();
  data.options.forEach(function(option) {
    const value = String(option && option.value || "").trim();
    if (!value) {
      throw new Error("Ongeldige antwoordmogelijkheid.");
    }
    if (optionValues.has(value)) {
      throw new Error("Dubbele antwoordmogelijkheden ontvangen.");
    }
    optionValues.add(value);
  });
  return {
    questions: data.questions.map(function(question) {
      return {
        id: Number(question.id),
        text: String(question.text)
      };
    }),
    options: data.options.map(function(option) {
      return {
        value: String(option.value).trim(),
        label: String(option.label || option.value).trim()
      };
    })
  };
}

function jsonpRequest(params) {
  return new Promise(function(resolve, reject) {
    const callbackName = "echoJsonp_" + createId().replace(/-/g, "");
    const script = document.createElement("script");
    const url = new URL(API_URL);
    Object.keys(params).forEach(function(key) {
      url.searchParams.set(key, params[key]);
    });
    url.searchParams.set("callback", callbackName);
    url.searchParams.set("_", String(Date.now()));
    let finished = false;
    function cleanup() {
      delete window[callbackName];
      script.remove();
    }
    window[callbackName] = function(data) {
      if (finished) return;
      finished = true;
      cleanup();
      resolve(data);
    };
    script.onerror = function() {
      if (finished) return;
      finished = true;
      cleanup();
      reject(new Error("JSONP_REQUEST_FAILED"));
    };
    script.src = url.toString();
    document.head.appendChild(script);
  });
}

async function fetchQuestions() {
  if (!API_URL || API_URL.includes("PASTE_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE")) {
    throw new Error("API_URL_NOT_CONFIGURED");
  }
  const data = validateQuestionData(
    await jsonpRequest({ action: "questions" })
  );
  state.questions = data.questions;
  state.options = data.options;
  saveCachedQuestions();
}

function loadCachedQuestions() {
  const cached = readJson(QUESTIONS_KEY, null);
  if (!cached || !Array.isArray(cached.questions) || !Array.isArray(cached.options)) {
    return false;
  }
  try {
    const data = validateQuestionData({
      success: true,
      questions: cached.questions,
      options: cached.options
    });
    state.questions = data.questions;
    state.options = data.options;
    return true;
  } catch (error) {
    return false;
  }
}

function updateQuestionCount() {
  el.count.textContent = state.questions.length + " vragen";
}

function renderQuestion() {
  if (!state.questions.length) {
    return;
  }
  state.currentIndex = Math.min(state.currentIndex, state.questions.length - 1);
  const question = state.questions[state.currentIndex];
  const number = state.currentIndex + 1;
  const percent = Math.round(number / state.questions.length * 100);
  el.progressLabel.textContent = "VRAAG " + number + " VAN " + state.questions.length;
  el.progressPercent.textContent = percent + "%";
  el.progressFill.style.width = percent + "%";
  el.questionText.textContent = question.text;
  el.answerList.querySelectorAll(".answer-option").forEach(function(node) {
    node.remove();
  });
  state.options.forEach(function(option) {
    const label = document.createElement("label");
    label.className = "answer-option";
    const input = document.createElement("input");
    input.type = "radio";
    input.name = "answer-" + question.id;
    input.value = option.value;
    input.checked = state.answers[String(question.id)] === option.value;
    input.addEventListener("change", function() {
      state.answers[String(question.id)] = option.value;
      el.validation.textContent = "";
      saveDraft();
    });
    const text = document.createElement("span");
    text.className = "answer-code";
    text.textContent = option.label;
    label.append(input, text);
    el.answerList.appendChild(label);
  });
  el.previous.disabled = state.currentIndex === 0;
  el.previous.style.opacity = state.currentIndex === 0 ? ".45" : "1";
  el.next.innerHTML = state.currentIndex === state.questions.length - 1
    ? 'Afronden <span aria-hidden="true">✓</span>'
    : 'Volgende <span aria-hidden="true">→</span>';
  el.validation.textContent = "\u00A0";
  saveDraft();
}

function cycleOption(delta) {
  if (!state.questions.length || !state.options.length) {
    return;
  }
  const question = state.questions[state.currentIndex];
  const currentValue = state.answers[String(question.id)];
  const currentOptionIndex = state.options.findIndex(function(opt) {
    return opt.value === currentValue;
  });
  let nextIndex;
  if (currentOptionIndex === -1) {
    nextIndex = delta > 0 ? 0 : state.options.length - 1;
  } else {
    nextIndex = (currentOptionIndex + delta + state.options.length) % state.options.length;
  }
  const chosenOption = state.options[nextIndex];
  state.answers[String(question.id)] = chosenOption.value;
  el.validation.textContent = "";
  saveDraft();

  const inputs = Array.from(el.answerList.querySelectorAll('input[type="radio"]'));
  inputs.forEach(function(radio, idx) {
    radio.checked = idx === nextIndex;
  });
}

function goToPreviousQuestion() {
  if (state.currentIndex > 0) {
    state.currentIndex--;
    saveDraft();
    renderQuestion();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function goToNextQuestion() {
  const question = state.questions[state.currentIndex];
  if (!question || !state.options.some(function(option) {
    return option.value === state.answers[String(question.id)];
  })) {
    el.validation.textContent = "Kies een antwoord om verder te gaan.";
    return;
  }
  if (state.currentIndex === state.questions.length - 1) {
    finishQuestionnaire();
    return;
  }
  state.currentIndex++;
  saveDraft();
  renderQuestion();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function handleQuestionnaireKeydown(event) {
  if (el.questionnaire.classList.contains("hidden")) {
    return;
  }
  if (el.restartDialog && el.restartDialog.open) {
    return;
  }
  const active = document.activeElement;
  if (
    active &&
    (active.tagName === "INPUT" && active.type !== "radio") ||
    active && (active.tagName === "TEXTAREA" || active.tagName === "SELECT" || active.isContentEditable)
  ) {
    return;
  }

  if (event.key === "ArrowUp") {
    event.preventDefault();
    cycleOption(-1);
  } else if (event.key === "ArrowDown") {
    event.preventDefault();
    cycleOption(1);
  } else if (event.key === "ArrowLeft") {
    event.preventDefault();
    goToPreviousQuestion();
  } else if (event.key === "ArrowRight") {
    event.preventDefault();
    goToNextQuestion();
  }
}

function showQuestionnaire() {
  if (!state.questions.length) {
    el.introCopy.textContent = "De vragenlijst is momenteel niet beschikbaar. Controleer je verbinding en probeer opnieuw.";
    return;
  }
  el.intro.classList.add("hidden");
  el.completion.classList.add("hidden");
  el.questionnaire.classList.remove("hidden");
  renderQuestion();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

async function startQuestionnaire() {
  if (state.startingZelfprofiel) {
    return;
  }

  const validation = validateZelfprofielForm();
  if (!validation.valid) {
    if (el.introValidation) {
      el.introValidation.textContent = validation.message;
    }
    return;
  }

  if (el.introValidation) {
    el.introValidation.textContent = "";
  }

  const form = getZelfprofielForm();
  const nameField = getNameField(form);
  state.respondentName = nameField ? nameField.value.trim() : state.respondentName.trim();
  state.zelfprofielAnswers = collectZelfprofielFormValues();
  const submissionId = getOrCreateSubmissionId();
  saveDraft();

  const payload = {
    action: "submit_zelfprofiel",
    submissionId: submissionId,
    submittedAt: new Date().toISOString(),
    respondentName: state.respondentName,
    fields: collectZelfprofielOrderedFields()
  };

  state.startingZelfprofiel = true;
  el.start.disabled = true;
  setIntroSyncBanner(
    true,
    false,
    "Zelfprofiel doorsturen naar de server…",
    "Even geduld, hierna start de vragenlijst automatisch."
  );

  try {
    await postZelfprofielToSheet(payload);
    setIntroSyncBanner(
      true,
      true,
      "Zelfprofiel opgeslagen",
      "De vragenlijst wordt nu geopend…"
    );
  } catch (error) {
    // Queue as fallback so nothing is ever lost if temporarily offline
    const queue = getQueue();
    if (!queue.some(function(entry) {
      return entry.payload &&
        entry.payload.action === "submit_zelfprofiel" &&
        entry.payload.submissionId === submissionId;
    })) {
      queue.push({
        payload: payload,
        attempts: 1,
        nextAttemptAt: Date.now() + RETRY_BASE_MS,
        createdAt: Date.now()
      });
      saveQueue(queue);
    }
    setIntroSyncBanner(
      true,
      false,
      "Lokaal bewaard — synchronisatie volgt op de achtergrond",
      "De verbinding lukte niet meteen; je gegevens worden automatisch opnieuw verstuurd."
    );
    clearTimeout(state.retryTimer);
    state.retryTimer = setTimeout(processQueue, RETRY_BASE_MS);
  } finally {
    state.startingZelfprofiel = false;
    el.start.disabled = false;
  }

  setTimeout(function() {
    setIntroSyncBanner(false);
    showQuestionnaire();
  }, 450);
}

function getQueue() {
  const queue = readJson(QUEUE_KEY, []);
  return Array.isArray(queue) ? queue : [];
}

function saveQueue(queue) {
  writeJson(QUEUE_KEY, queue);
  updateSyncUi();
}

function createSubmission() {
  const answers = {};
  state.questions.forEach(function(question) {
    answers[String(question.id)] = state.answers[String(question.id)];
  });
  return {
    action: "submit",
    submissionId: getOrCreateSubmissionId(),
    submittedAt: new Date().toISOString(),
    questions: state.questions.map(function(question) {
      return {
        id: question.id,
        text: question.text
      };
    }),
    answers: answers
  };
}

function finishQuestionnaire() {
  const unansweredIndex = state.questions.findIndex(function(question) {
    return !state.options.some(function(option) {
      return option.value === state.answers[String(question.id)];
    });
  });
  if (unansweredIndex >= 0) {
    state.currentIndex = unansweredIndex;
    renderQuestion();
    el.validation.textContent = "Beantwoord eerst deze vraag om verder te gaan.";
    return;
  }
  const submission = createSubmission();
  const queue = getQueue();
  queue.push({
    payload: submission,
    attempts: 0,
    nextAttemptAt: 0,
    createdAt: Date.now()
  });
  saveQueue(queue);
  state.submittedId = submission.submissionId;
  el.questionnaire.classList.add("hidden");
  el.completion.classList.remove("hidden");
  el.completion.querySelector("#completion-copy").textContent =
    "Je antwoorden worden nu gesynchroniseerd met de server. Sluit dit venster pas wanneer de synchronisatie is voltooid.";
  setDeliveryState("queued", "Inzending lokaal bewaard. Synchronisatie wordt gestart…");
  updateSyncUi();
  window.scrollTo({ top: 0, behavior: "smooth" });
  processQueue();
}

async function sendSubmission(item) {
  if (item.payload && item.payload.action === "submit_zelfprofiel") {
    return postZelfprofielToSheet(item.payload);
  }
  if (!API_URL || API_URL.includes("PASTE_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE")) {
    throw new Error("API_URL_NOT_CONFIGURED");
  }
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8"
      },
      body: JSON.stringify(item.payload),
      redirect: "follow"
    });
    const result = await response.json();
    if (result && result.success === true) {
      return result;
    }
    throw new Error(result && result.error ? result.error : "SERVER_REJECTED");
  } catch (error) {
    const status = await jsonpRequest({
      action: "status",
      submissionId: item.payload.submissionId
    });
    if (status && status.success === true && status.received === true) {
      return {
        success: true,
        duplicate: true,
        submissionId: item.payload.submissionId
      };
    }
    throw error;
  }
}

function retryDelay(attempts) {
  return RETRY_BASE_MS;
}

async function processQueue() {
  updateSyncUi();
  if (state.sending || !navigator.onLine) {
    return;
  }
  const queue = getQueue();
  if (!queue.length) {
    if (state.submittedId) {
      setDeliveryState("sent", "Inzending ontvangen.");
    }
    updateSyncUi();
    return;
  }
  const item = queue[0];
  const delay = Math.max(0, Number(item.nextAttemptAt || 0) - Date.now());
  if (delay > 0) {
    clearTimeout(state.retryTimer);
    state.retryTimer = setTimeout(processQueue, delay);
    return;
  }
  state.sending = true;
  updateSyncUi();
  if (state.submittedId === item.payload.submissionId && item.payload.action === "submit") {
    setDeliveryState("sending", "Bezig met verzenden naar de server… Sluit de pagina nog niet.");
  }
  try {
    const result = await sendSubmission(item);
    const currentQueue = getQueue().filter(function(entry) {
      return !(
        entry.payload.submissionId === item.payload.submissionId &&
        entry.payload.action === item.payload.action
      );
    });
    state.sending = false;
    saveQueue(currentQueue);
    if (state.submittedId === item.payload.submissionId && item.payload.action === "submit") {
      setDeliveryState(
        "sent",
        result.duplicate
          ? "Deze inzending was al ontvangen. Alles is in orde."
          : "Inzending ontvangen."
      );
    }
    if (currentQueue.length) {
      processQueue();
    }
  } catch (error) {
    const currentQueue = getQueue();
    const index = currentQueue.findIndex(function(entry) {
      return (
        entry.payload.submissionId === item.payload.submissionId &&
        entry.payload.action === item.payload.action
      );
    });
    let delayMs = RETRY_BASE_MS;
    if (index >= 0) {
      currentQueue[index].attempts = (currentQueue[index].attempts || 0) + 1;
      delayMs = retryDelay(currentQueue[index].attempts);
      currentQueue[index].nextAttemptAt = Date.now() + delayMs;
    }
    state.sending = false;
    saveQueue(currentQueue);
    const message = error.message === "API_URL_NOT_CONFIGURED"
      ? "De API-URL moet nog worden ingevuld. Je inzending blijft lokaal bewaard."
      : "Nog niet bevestigd. Je inzending blijft bewaard en wordt opnieuw geprobeerd.";
    if (state.submittedId === item.payload.submissionId && item.payload.action === "submit") {
      setDeliveryState("error", message);
    }
    clearTimeout(state.retryTimer);
    state.retryTimer = setTimeout(processQueue, delayMs);
  }
}

function setDeliveryState(status, message) {
  el.deliveryStatus.dataset.state = status;
  el.deliveryText.textContent = message;
}

function resumeQuestionnaire() {
  if (!state.questions.length) return;
  const firstUnansweredIndex = state.questions.findIndex(function(question) {
    const answer = state.answers[String(question.id)];
    return answer === undefined || answer === null || answer === "";
  });
  state.currentIndex = firstUnansweredIndex === -1
    ? state.questions.length - 1
    : firstUnansweredIndex;
  saveDraft();
  renderQuestion();
}

async function initialize() {
  loadDraft();
  const formPromise = loadZelfprofielForm();
  const hasCachedQuestions = loadCachedQuestions();
  if (hasCachedQuestions) {
    updateQuestionCount();
    if (Object.keys(state.answers).length) {
      el.start.innerHTML = 'Verdergaan met de vragenlijst <span aria-hidden="true">↗</span>';
    }
  }
  try {
    await fetchQuestions();
    await formPromise;
    if (state.formLoaded) {
      el.start.disabled = false;
    }
    updateQuestionCount();
    if (Object.keys(state.answers).length) {
      el.start.innerHTML = 'Verdergaan met de vragenlijst <span aria-hidden="true">↗</span>';
    }
  } catch (error) {
    await formPromise;
    if (!hasCachedQuestions) {
      el.start.disabled = true;
      el.introCopy.textContent =
        "De vragenlijst kon niet worden geladen. Controleer de API-URL en je internetverbinding.";
    } else {
      el.introCopy.textContent =
        "De verbinding is niet beschikbaar. De laatst geladen vragenlijst wordt gebruikt.";
    }
  }
  resumeQuestionnaire();
  state.loading = false;
  updateSyncUi();
  processQueue();
}

function openRestartConfirmation() {
  if (el.restartDialog && typeof el.restartDialog.showModal === "function") {
    if (!el.restartDialog.open) {
      el.restartDialog.showModal();
    }
    return;
  }
  const confirmed = window.confirm(
    "Opnieuw beginnen? Je zelfprofiel, je antwoorden, de lokaal bewaarde vragenlijst en alle nog niet verzonden inzendingen op dit toestel worden verwijderd."
  );
  if (confirmed) {
    restartQuestionnaire();
  }
}

function cancelRestart() {
  if (el.restartDialog && el.restartDialog.open) {
    el.restartDialog.close();
  }
}

function restartQuestionnaire() {
  localStorage.removeItem("echoQuestionnaireDraftV2");
  localStorage.removeItem("echoQuestionnaireQuestionsV2");
  localStorage.removeItem("echoQuestionnaireQueueV2");
  clearTimeout(state.retryTimer);
  location.reload();
}

el.start.addEventListener("click", startQuestionnaire);
if (el.restart) {
  el.restart.addEventListener("click", openRestartConfirmation);
}
if (el.cancelRestart) {
  el.cancelRestart.addEventListener("click", cancelRestart);
}
if (el.confirmRestart) {
  el.confirmRestart.addEventListener("click", restartQuestionnaire);
}
if (el.restartDialog) {
  el.restartDialog.addEventListener("click", function(event) {
    if (event.target === el.restartDialog) {
      cancelRestart();
    }
  });
}

el.previous.addEventListener("click", goToPreviousQuestion);
el.next.addEventListener("click", goToNextQuestion);
document.addEventListener("keydown", handleQuestionnaireKeydown);

window.addEventListener("beforeunload", function(event) {
  if (hasPendingSync()) {
    event.preventDefault();
    event.returnValue = "";
  }
});

el.edit.addEventListener("click", function() {
  state.currentIndex = 0;
  showQuestionnaire();
});

window.addEventListener("online", processQueue);
document.addEventListener("visibilitychange", function() {
  if (!document.hidden) {
    processQueue();
  }
});

initialize();
