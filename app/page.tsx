import Image from "next/image";
import SectionTitle from "@/components/SectionTitle";

const timeline = [
  {
    time: "14h30",
    title: "Cérémonie religieuse",
    text: "Debut de la ceremonie a l'eglise Notre Dame des Champs.",
  },
  {
    time: "18h00",
    title: "Vin d'honneur",
    text: "Retrouvons-nous pour le cocktail et les premiers toasts.",
  },
  {
    time: "20h00",
    title: "Dîner & soirée",
    text: "Dîner puis soirée festive pour célébrer cette journée ensemble.",
  },
];

const accommodations = [
  {
    title: "Saint-Jean-le-Thomas",
    text: "Au plus proche du lieu de réception, pratique pour rentrer rapidement après la soirée.",
  },
  {
    title: "Sartilly-Baie-Bocage",
    text: "A quelques minutes en voiture, avec plusieurs options d’hébergements de groupe.",
  },
  {
    title: "Avranches",
    text: "Plus de choix en hôtels et chambres d’hôtes, idéal pour un week-end complet.",
  },
];

const gallery = [
  { label: "Photo couple 1", src: "/photocouple1.jpeg" },
  { label: "Photo couple 2", src: "/photocouple2.jpeg" },
  { label: "Photo couple 3", src: "/photocouple3.jpeg" },
  { label: "Photo couple 4", src: "/photocouple4.jpeg" },
  { label: "Photo couple 5", src: "/photocouple5.jpeg" },
];

const sweetDetails = [
  {
    title: "Dress code",
    text: "Tenue elegante et confortable. Les tons naturels et lumineux se marieront bien avec le lieu.",
  },
  {
    title: "Photos souvenirs",
    text: "Un espace photo sera prevu pendant le cocktail pour capturer vos plus beaux sourires.",
  },
  {
    title: "Playlist participative",
    text: "Envoyez-nous vos chansons incontournables pour la soiree, on glissera vos titres favoris.",
  },
];

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-overlay" />
        <div className="container hero-content">
          <p className="overline">Samedi 11 septembre 2027 • Manche</p>
          <div className="hero-title-shell">
            <Image src="/logo.png" alt="" width={170} height={170} className="hero-title-logo hero-title-logo-left" aria-hidden />
            <h1>Valentine & Thomas</h1>
            <Image src="/logo.png" alt="" width={170} height={170} className="hero-title-logo hero-title-logo-right" aria-hidden />
          </div>
          <p className="hero-text">
            Plus de 5 ans d'aventures deja et nous voila prets a unir nos vies. Nous serions ravis de partager ce moment avec vous.
          </p>
          <div className="hero-couple-frame">
            <Image
              src="/photocouple1.jpeg"
              alt="Photo du couple"
              fill
              sizes="(max-width: 768px) 92vw, 540px"
              className="hero-couple-photo"
              priority
            />
          </div>
        </div>
      </section>

      <section className="section action-section">
        <div className="container hero-actions">
          <a
            className="button button-primary transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_28px_rgba(52,40,35,0.22)]"
            href="#rsvp"
          >
            Confirmer ma présence
          </a>
          <a
            className="button button-secondary transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_12px_24px_rgba(52,40,35,0.14)]"
            href="#lieux"
          >
            Liens utiles
          </a>
        </div>
      </section>

      <section className="section intro-section">
        <div className="container intro-grid">
          <div className="card soft-card intro-main-card motion-safe:opacity-0 motion-safe:[animation:fade-up_900ms_ease-out_forwards] motion-safe:[animation-timeline:view()] motion-safe:[animation-range:entry_10%_cover_35%]">
            <SectionTitle
              eyebrow="Le grand jour"
              title="Nous vous donnons rendez-vous le samedi 11 septembre 2027"
              description="Une journee de celebration en trois temps: ceremonie, vin d'honneur puis diner et soiree festive, entoures de nos proches."
            />
            <p>
              Merci d'etre a nos cotes pour ce moment. Cette page rassemble toutes les informations essentielles pour vivre la journee avec nous.
            </p>
          </div>
          <div className="image-card motion-safe:opacity-0 motion-safe:[animation:fade-up_900ms_ease-out_forwards] motion-safe:[animation-timeline:view()] motion-safe:[animation-range:entry_8%_cover_33%]">
            <div className="couple-image-wrapper large-placeholder">
              <Image
                src="/photocouple2.jpeg"
                alt="Portrait du couple"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="gallery-image"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="programme" className="section light-section">
        <div className="container">
          <SectionTitle
            eyebrow="Programme"
            title="Programme, heure et date"
            description="Le deroule du samedi 11 septembre 2027, selon le faire-part."
            center
          />
          <div className="timeline-grid">
            {timeline.map((item, index) => (
              <article
                key={item.time}
                className={`timeline-card motion-safe:opacity-0 motion-safe:[animation:fade-up_760ms_ease-out_forwards] motion-safe:[animation-timeline:view()] motion-safe:[animation-range:entry_10%_cover_34%] ${
                  index === 1 ? "motion-safe:[animation-delay:90ms]" : index === 2 ? "motion-safe:[animation-delay:180ms]" : ""
                }`}
              >
                <span className="time-chip">Samedi 11 septembre • {item.time}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="lieux" className="section accent-section">
        <div className="container">
          <SectionTitle
            eyebrow="Lieux"
            title="Adresses et itineraires"
            description="Retrouvez ici tous les liens Maps utiles pour la ceremonie et la reception."
            center
          />
          <div className="three-columns">
            <div className="info-card motion-safe:opacity-0 motion-safe:[animation:fade-up_760ms_ease-out_forwards] motion-safe:[animation-timeline:view()] motion-safe:[animation-range:entry_10%_cover_34%]">
              <SectionTitle eyebrow="Église" title="Cérémonie religieuse" />
              <p>Notre Dame des Champs, 50300 Avranches a 14h30.</p>
              <a
                className="text-link"
                href="https://www.google.com/maps/search/?api=1&query=Eglise+Notre+Dame+des+Champs%2C+50300+Avranches"
                target="_blank"
                rel="noreferrer"
              >
                Ouvrir l'itineraire vers l'eglise
              </a>
            </div>
            <div className="info-card motion-safe:opacity-0 motion-safe:[animation:fade-up_760ms_ease-out_forwards] motion-safe:[animation-timeline:view()] motion-safe:[animation-range:entry_10%_cover_34%] motion-safe:[animation-delay:90ms]">
              <SectionTitle eyebrow="Lieu" title="Château Les Hauts" />
              <p>7 Av. de la Libération, 50530 Saint-Jean-le-Thomas</p>
              <a
                className="text-link"
                href="https://www.google.com/maps/search/?api=1&query=7+Av.+de+la+Liberation%2C+50530+Saint-Jean-le-Thomas"
                target="_blank"
                rel="noreferrer"
              >
                Ouvrir l'itineraire vers le lieu
              </a>
            </div>
            <div className="info-card motion-safe:opacity-0 motion-safe:[animation:fade-up_760ms_ease-out_forwards] motion-safe:[animation-timeline:view()] motion-safe:[animation-range:entry_10%_cover_34%] motion-safe:[animation-delay:180ms]">
              <SectionTitle eyebrow="Hébergement" title="Zones recommandées" />
              <div className="accommodation-list">
                {accommodations.map((item) => (
                  <article key={item.title} className="accommodation-item">
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle
            eyebrow="Galerie"
            title="Quelques photos de nous"
            description="Un aperçu de notre univers avant le grand jour."
            center
          />
          <div className="gallery-grid">
            {gallery.map((item, index) => (
              <div
                key={item.label}
                className={`gallery-image-wrapper gallery-placeholder motion-safe:opacity-0 motion-safe:[animation:fade-up_760ms_ease-out_forwards] motion-safe:[animation-timeline:view()] motion-safe:[animation-range:entry_12%_cover_36%] ${
                  index === 1
                    ? "motion-safe:[animation-delay:90ms]"
                    : index === 2
                      ? "motion-safe:[animation-delay:180ms]"
                      : index === 3
                        ? "motion-safe:[animation-delay:270ms]"
                        : index === 4
                          ? "motion-safe:[animation-delay:360ms]"
                          : ""
                }`}
              >
                <Image
                  src={item.src}
                  alt={item.label}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="gallery-image"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section light-section">
        <div className="container">
          <SectionTitle
            eyebrow="Petits plus"
            title="Quelques details pour une belle journee"
            description="Des touches en plus pour que tout le monde profite pleinement de la fete."
            center
          />
          <div className="details-grid">
            {sweetDetails.map((item, index) => (
              <article
                key={item.title}
                className={`detail-card motion-safe:opacity-0 motion-safe:[animation:fade-up_760ms_ease-out_forwards] motion-safe:[animation-timeline:view()] motion-safe:[animation-range:entry_12%_cover_36%] ${
                  index === 1 ? "motion-safe:[animation-delay:90ms]" : index === 2 ? "motion-safe:[animation-delay:180ms]" : ""
                }`}
              >
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="rsvp" className="section rsvp-section">
        <div className="container rsvp-card">
          <span className="eyebrow">RSVP</span>
          <h2>Dites-nous si vous serez présents</h2>
          <p>Merci de remplir ce formulaire pour nous aider a organiser au mieux le vin d'honneur, le diner et la soiree.</p>
          <form className="rsvp-form" action="mailto:bonjour@mariage.fr" method="post" encType="text/plain">
            <label>
              Nom et prénom
              <input type="text" name="nom" required />
            </label>
            <label>
              Email
              <input type="email" name="email" required />
            </label>
            <label>
              Nombre de personnes
              <input type="number" name="accompagnants" min="1" defaultValue={1} required />
            </label>
            <label>
              Présence
              <select name="presence" required defaultValue="">
                <option value="" disabled>
                  Choisir une option
                </option>
                <option value="oui">Oui, je serai présent</option>
                <option value="non">Non, je ne pourrai pas venir</option>
              </select>
            </label>
            <label className="full-width">
              Message (allergies, informations utiles)
              <textarea name="message" rows={4} />
            </label>
            <button
              className="button button-primary full-width transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_28px_rgba(52,40,35,0.22)]"
              type="submit"
            >
              Envoyer ma réponse
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
