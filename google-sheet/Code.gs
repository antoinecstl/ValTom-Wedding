/**
 * Script à coller dans le Google Sheet des réponses (Extensions → Apps Script).
 * Il reçoit les réponses du site et les ajoute en lignes dans l'onglet « Réponses ».
 *
 * 1. Remplacez SECRET ci-dessous par un mot de passe au hasard (le même que SHEET_SECRET sur le site).
 * 2. Déployer → Nouveau déploiement → Type « Application Web »
 *    Exécuter en tant que : Moi · Qui a accès : Tout le monde
 * 3. Copiez l'URL obtenue (…/exec) dans la variable SHEET_WEBHOOK_URL du site.
 */
const SECRET = "remplacez-moi";
const SHEET_NAME = "Réponses";
const HEADERS = [
  "Date", "Nom", "E-mail", "Téléphone", "Présent", "Moments", "Adultes", "Enfants",
  "Accompagnants", "Allergies", "Régimes", "Précisions régime", "Message",
];
const EVENT_LABELS = { ceremonie: "Cérémonie & cocktail", diner: "Dîner & soirée", brunch: "Brunch" };

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) sh = ss.insertSheet(SHEET_NAME);
  if (sh.getLastRow() === 0) {
    sh.appendRow(HEADERS);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
  }
  return sh;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/** Force le texte brut : garde le 0 des téléphones et empêche une réponse d'être lue comme une formule. */
function text_(v) {
  return v ? "'" + v : "";
}

function doPost(e) {
  const body = JSON.parse(e.postData.contents);
  if (body.secret !== SECRET) return json_({ ok: false, error: "unauthorized" });
  const r = body.row;
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    sheet_().appendRow([
      new Date(), text_(r.name), text_(r.email), text_(r.phone), r.attending ? "Oui" : "Non",
      r.events.map((k) => EVENT_LABELS[k] || k).join(" + "), r.adults, r.children,
      text_(r.guest_names), text_(r.allergies), r.diets.join(", "), text_(r.diet_details), text_(r.message),
    ]);
  } finally {
    lock.releaseLock();
  }
  return json_({ ok: true });
}

/** Lecture des réponses par la page /reponses du site. */
function doGet(e) {
  if (e.parameter.secret !== SECRET) return json_({ ok: false, error: "unauthorized" });
  const values = sheet_().getDataRange().getValues().slice(1);
  const keyOf = Object.fromEntries(Object.entries(EVENT_LABELS).map(([k, v]) => [v, k]));
  const rows = values.map((v, i) => ({
    id: String(i + 2),
    created_at: v[0] instanceof Date ? v[0].toISOString() : String(v[0]),
    name: String(v[1]), email: String(v[2]), phone: String(v[3]), attending: v[4] === "Oui",
    events: String(v[5]).split(" + ").filter(Boolean).map((l) => keyOf[l] || l),
    adults: Number(v[6]) || 0, children: Number(v[7]) || 0, guest_names: String(v[8]),
    allergies: String(v[9]), diets: String(v[10]).split(", ").filter(Boolean),
    diet_details: String(v[11]), message: String(v[12]),
  }));
  return json_({ ok: true, rows: rows.reverse() });
}
