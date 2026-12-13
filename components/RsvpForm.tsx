"use client";

import { useState, type FormEvent } from "react";
import { diets, rsvpEvents, type RsvpEventKey } from "@/lib/content";

type Status = "idle" | "sending" | "done" | "error";

type Recap = {
  name: string;
  attending: boolean;
  events: string[];
  adults: number;
  children: number;
  allergies: string;
  diets: string[];
};

export default function RsvpForm() {
  const [attending, setAttending] = useState<"" | "oui" | "non">("");
  const [events, setEvents] = useState<RsvpEventKey[]>([]);
  const [hasAllergy, setHasAllergy] = useState<"" | "oui" | "non">("");
  const [selectedDiets, setSelectedDiets] = useState<string[]>([]);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [recap, setRecap] = useState<Recap | null>(null);

  const toggle = <T,>(list: T[], value: T) => (list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const form = new FormData(e.currentTarget);

    if (attending === "oui" && events.length === 0) {
      setError("Indiquez au moins un moment auquel vous êtes invité(e).");
      return;
    }
    if (attending === "oui" && hasAllergy === "") {
      setError("Merci de nous dire si vous avez une allergie ou une intolérance alimentaire.");
      return;
    }

    const payload = {
      name: String(form.get("name") ?? "").trim(),
      email: String(form.get("email") ?? "").trim(),
      phone: String(form.get("phone") ?? "").trim(),
      attending: attending === "oui",
      events: attending === "oui" ? events : [],
      adults: attending === "oui" ? Number(form.get("adults") ?? 1) : 0,
      children: attending === "oui" ? Number(form.get("children") ?? 0) : 0,
      guest_names: String(form.get("guest_names") ?? "").trim(),
      allergies: attending === "oui" && hasAllergy === "oui" ? String(form.get("allergies") ?? "").trim() : "",
      diets: attending === "oui" ? selectedDiets : [],
      diet_details: String(form.get("diet_details") ?? "").trim(),
      message: String(form.get("message") ?? "").trim(),
      website: String(form.get("website") ?? ""), // pot de miel anti-spam
    };

    setStatus("sending");
    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Une erreur est survenue.");
      }
      setRecap({
        name: payload.name,
        attending: payload.attending,
        events: rsvpEvents.filter((ev) => payload.events.includes(ev.key)).map((ev) => ev.label),
        adults: payload.adults,
        children: payload.children,
        allergies: payload.allergies,
        diets: payload.diets,
      });
      setStatus("done");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Une erreur est survenue.");
    }
  }

  if (status === "done" && recap) {
    return (
      <div className="rsvp-done" role="status">
        <p className="script">Merci {recap.name.split(" ")[0]} !</p>
        {recap.attending ? (
          <>
            <p>Nous avons bien reçu votre réponse, nous avons hâte de vous retrouver.</p>
            <ul className="recap">
              <li>
                <strong>Présent(e)s à :</strong> {recap.events.join(", ")}
              </li>
              <li>
                <strong>Personnes :</strong> {recap.adults} adulte{recap.adults > 1 ? "s" : ""}
                {recap.children ? `, ${recap.children} enfant${recap.children > 1 ? "s" : ""}` : ""}
              </li>
              <li>
                <strong>Allergies :</strong> {recap.allergies || "aucune"}
              </li>
              <li>
                <strong>Régime particulier :</strong> {recap.diets.length ? recap.diets.join(", ") : "aucun"}
              </li>
            </ul>
          </>
        ) : (
          <p>Nous avons bien reçu votre réponse. Vous nous manquerez, merci de nous avoir prévenus.</p>
        )}
        <p className="small">Une erreur ? Renvoyez simplement le formulaire : nous tiendrons compte de votre dernière réponse.</p>
        <button className="button button-ghost" onClick={() => setStatus("idle")}>
          Modifier ma réponse
        </button>
      </div>
    );
  }

  return (
    <form className="rsvp-form" onSubmit={onSubmit} noValidate={false}>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="honeypot" aria-hidden />

      <fieldset className="field-group">
        <legend>Vous</legend>
        <label className="field full">
          <span>Prénom et nom *</span>
          <input type="text" name="name" required autoComplete="name" />
        </label>
        <label className="field">
          <span>E-mail</span>
          <input type="email" name="email" autoComplete="email" />
        </label>
        <label className="field">
          <span>Téléphone</span>
          <input type="tel" name="phone" autoComplete="tel" />
        </label>
      </fieldset>

      <fieldset className="field-group">
        <legend>Serez-vous des nôtres ? *</legend>
        <div className="choice-row full">
          <label className={`choice ${attending === "oui" ? "is-on" : ""}`}>
            <input type="radio" name="attending" value="oui" required checked={attending === "oui"} onChange={() => setAttending("oui")} />
            Oui, avec joie
          </label>
          <label className={`choice ${attending === "non" ? "is-on" : ""}`}>
            <input type="radio" name="attending" value="non" checked={attending === "non"} onChange={() => setAttending("non")} />
            Non, malheureusement
          </label>
        </div>
      </fieldset>

      {attending === "oui" ? (
        <>
          <fieldset className="field-group">
            <legend>Vous êtes invité(e) au… *</legend>
            <p className="hint full">
              Cochez les moments indiqués sur votre faire-part : ce formulaire est commun à tous les invités.
            </p>
            <div className="event-grid full">
              {rsvpEvents.map((ev) => (
                <label key={ev.key} className={`event-choice ${events.includes(ev.key) ? "is-on" : ""}`}>
                  <input type="checkbox" checked={events.includes(ev.key)} onChange={() => setEvents((l) => toggle(l, ev.key))} />
                  <span className="event-label">{ev.label}</span>
                  <span className="event-when">{ev.when}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="field-group">
            <legend>Combien serez-vous ?</legend>
            <label className="field">
              <span>Adultes (vous compris)</span>
              <input type="number" name="adults" min={1} max={10} defaultValue={1} required />
            </label>
            <label className="field">
              <span>Enfants</span>
              <input type="number" name="children" min={0} max={10} defaultValue={0} />
            </label>
            <label className="field full">
              <span>Prénom et nom des personnes qui vous accompagnent</span>
              <input type="text" name="guest_names" placeholder="Ex. : Camille Martin, Léo Martin (6 ans)" />
            </label>
          </fieldset>

          <fieldset className="field-group">
            <legend>À table</legend>
            <div className="full">
              <span className="field-question">Une allergie ou une intolérance alimentaire ? *</span>
              <div className="choice-row">
                <label className={`choice ${hasAllergy === "non" ? "is-on" : ""}`}>
                  <input type="radio" name="has_allergy" value="non" checked={hasAllergy === "non"} onChange={() => setHasAllergy("non")} />
                  Non
                </label>
                <label className={`choice ${hasAllergy === "oui" ? "is-on" : ""}`}>
                  <input type="radio" name="has_allergy" value="oui" checked={hasAllergy === "oui"} onChange={() => setHasAllergy("oui")} />
                  Oui
                </label>
              </div>
            </div>
            {hasAllergy === "oui" ? (
              <label className="field full">
                <span>Lesquelles, et pour qui ? *</span>
                <input type="text" name="allergies" required placeholder="Ex. : arachides (Camille), crustacés (Léo)" />
              </label>
            ) : null}

            <div className="full">
              <span className="field-question">Un régime alimentaire particulier ?</span>
              <div className="diet-grid">
                {diets.map((d) => (
                  <label key={d} className={`chip ${selectedDiets.includes(d) ? "chip-active" : ""}`}>
                    <input type="checkbox" checked={selectedDiets.includes(d)} onChange={() => setSelectedDiets((l) => toggle(l, d))} />
                    {d}
                  </label>
                ))}
              </div>
            </div>
            <label className="field full">
              <span>Précisions (pour qui, autre régime…)</span>
              <input type="text" name="diet_details" />
            </label>
          </fieldset>
        </>
      ) : null}

      {attending ? (
        <fieldset className="field-group">
          <legend>Un petit mot</legend>
          <label className="field full">
            <span className="sr-only">Message</span>
            <textarea name="message" rows={3} placeholder="Facultatif" />
          </label>
        </fieldset>
      ) : null}

      {error ? (
        <p className="form-error" role="alert">
          {error}
        </p>
      ) : null}

      <button className="button button-primary full" type="submit" disabled={!attending || status === "sending"}>
        {status === "sending" ? "Envoi en cours…" : "Envoyer ma réponse"}
      </button>
    </form>
  );
}
