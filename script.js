const form = document.querySelector("#reflection-form");
const summary = document.querySelector("#summary");
const statusText = document.querySelector("#status");
const clearButton = document.querySelector("#clear-button");

const fields = [
  { name: "body", label: "Kroppen" },
  { name: "thought", label: "Tanken" },
  { name: "feeling", label: "Folelsen" },
  { name: "release", label: "At give slip" },
  { name: "carry", label: "Det du tager med" },
  { name: "step", label: "Naeste skridt" }
];

const storageKey = "meditationsrefleksion-svar";

function loadAnswers() {
  try {
    const saved = localStorage.getItem(storageKey);
    return saved ? JSON.parse(saved) : {};
  } catch {
    return {};
  }
}

function saveAnswers(answers) {
  localStorage.setItem(storageKey, JSON.stringify(answers));
}

function fillForm(answers) {
  for (const field of fields) {
    const input = form.elements[field.name];
    input.value = answers[field.name] || "";
  }
}

function renderSummary(answers) {
  const answeredFields = fields.filter((field) => answers[field.name]?.trim());

  if (answeredFields.length === 0) {
    summary.className = "summary empty";
    summary.textContent = "Udfyld formularen og tryk pa \"Gem refleksion\" for at se din opsummering her.";
    statusText.textContent = "Ingen svar gemt endnu.";
    return;
  }

  summary.className = "summary";
  summary.replaceChildren();

  for (const field of answeredFields) {
    const item = document.createElement("article");
    const title = document.createElement("strong");
    const text = document.createElement("div");

    item.className = "summary-item";
    title.textContent = field.label;
    text.textContent = answers[field.name].trim();

    item.append(title, text);
    summary.append(item);
  }

  statusText.textContent = `Senest gemt: ${new Date().toLocaleTimeString("da-DK", {
    hour: "2-digit",
    minute: "2-digit"
  })}`;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const answers = Object.fromEntries(
    fields.map((field) => [field.name, form.elements[field.name].value])
  );

  saveAnswers(answers);
  renderSummary(answers);
});

clearButton.addEventListener("click", () => {
  localStorage.removeItem(storageKey);
  form.reset();
  renderSummary({});
});

const initialAnswers = loadAnswers();
fillForm(initialAnswers);
renderSummary(initialAnswers);
