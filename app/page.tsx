import SectionTitle from "@/components/SectionTitle";

const timeline = [
  {
    time: "15h30",
    title: "Cérémonie",
    text: "Rendez-vous dans les jardins du Domaine des Oliviers pour l’échange des vœux.",
  },
  {
    time: "17h00",
    title: "Cocktail",
    text: "Champagne, musique live et photos au coucher du soleil.",
  },
  {
    time: "20h00",
    title: "Dîner & soirée",
    text: "Un dîner festif suivi d’une soirée dansante jusque tard dans la nuit.",
  },
];

const faq = [
  {
    question: "Comment confirmer ma présence ?",
    answer: "Cliquez sur le bouton RSVP pour nous envoyer un mail ou remplacer ce lien par votre formulaire préféré.",
  },
  {
    question: "Y a-t-il un dress code ?",
    answer: "Tenue élégante. Les tons pastel, crème et terracotta s’accorderont parfaitement au lieu.",
  },
  {
    question: "Peut-on venir avec des enfants ?",
    answer: "Oui, prévenez-nous simplement à l’avance afin que nous puissions organiser l’accueil au mieux.",
  },
];

const gallery = ["Moment 01", "Moment 02", "Moment 03", "Moment 04"];

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-overlay" />
        <div className="container hero-content">
          <p className="overline">Samedi 11 Septembre 2027 • Bretagne</p>
          <h1>Valentine & Thomas</h1>
          <p className="hero-text">
            Nous serions ravis de célébrer cette journée unique avec vous. Retrouvez ici toutes les informations utiles pour préparer votre venue.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#rsvp">
              Confirmer ma présence
            </a>
            <a className="button button-secondary" href="#programme">
              Voir le programme
            </a>
          </div>
        </div>
      </section>

      <section className="intro-section">
        <div className="container intro-grid">
          <div className="card soft-card">
            <span className="eyebrow">Le grand jour</span>
            <h2>Un mariage intime, solaire et plein de douceur</h2>
            <p>
              Ce template a été pensé pour te donner une base propre et moderne : sections éditoriales, informations pratiques, design responsive et code simple à personnaliser.
            </p>
          </div>
          <div className="stats-grid">
            <div className="stat-card">
              <strong>11.09.2027</strong>
              <span>Date</span>
            </div>
            <div className="stat-card">
              <strong>Bretagne</strong>
              <span>Lieu</span>
            </div>
            <div className="stat-card">
              <strong>15h30</strong>
              <span>Début</span>
            </div>
            <div className="stat-card">
              <strong>RSVP</strong>
              <span>Avant le 15 mai</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section light-section">
        <div className="container two-columns">
          <div>
            <SectionTitle
              eyebrow="Notre histoire"
              title="Quelques mots pour présenter votre couple"
              description="Remplace facilement ce texte par votre rencontre, vos souvenirs marquants et l’esprit que vous voulez donner à votre mariage."
            />
            <p>
              Vous pouvez raconter votre rencontre, votre parcours, ou simplement expliquer pourquoi vous avez choisi ce lieu et cette ambiance. Cette zone fonctionne très bien pour un message chaleureux et personnel.
            </p>
          </div>
          <div className="image-card">
            <div className="image-placeholder large-placeholder">
              <span>Photo du couple</span>
            </div>
          </div>
        </div>
      </section>

      <section id="programme" className="section">
        <div className="container">
          <SectionTitle
            eyebrow="Programme"
            title="Le déroulé de la journée"
            description="Une timeline simple pour aider les invités à se projeter."
            center
          />
          <div className="timeline-grid">
            {timeline.map((item) => (
              <article key={item.time} className="timeline-card">
                <span className="time-chip">{item.time}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section accent-section">
        <div className="container three-columns">
          <div className="info-card">
            <SectionTitle eyebrow="Lieu" title="Domaine des Oliviers" />
            <p>Le mont saint-michel est NORMAND !</p>
            <a className="text-link" href="https://maps.google.com" target="_blank" rel="noreferrer">
              Ouvrir l’itinéraire
            </a>
          </div>
          <div className="info-card">
            <SectionTitle eyebrow="Hébergement" title="Où dormir ?" />
            <p>Ajoute ici quelques recommandations d’hôtels, gîtes ou navettes selon votre organisation.</p>
          </div>
          <div className="info-card">
            <SectionTitle eyebrow="Infos pratiques" title="Ce qu’il faut savoir" />
            <p>Stationnement, allergies, accès PMR, plan B en cas de pluie : cette section est idéale pour centraliser les détails utiles.</p>
          </div>
        </div>
      </section>

      <section className="section light-section">
        <div className="container">
          <SectionTitle
            eyebrow="Galerie"
            title="Quelques images pour poser l’ambiance"
            description="Tu peux remplacer ces blocs par de vraies photos via /public et le composant next/image."
            center
          />
          <div className="gallery-grid">
            {gallery.map((label) => (
              <div key={label} className="image-placeholder gallery-placeholder">
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container faq-grid">
          <div>
            <SectionTitle
              eyebrow="FAQ"
              title="Questions fréquentes"
              description="Une petite FAQ évite beaucoup d’échanges logistiques avant le jour J."
            />
          </div>
          <div className="faq-list">
            {faq.map((item) => (
              <article key={item.question} className="faq-card">
                <h3>{item.question}</h3>
                <p>{item.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="rsvp" className="section rsvp-section">
        <div className="container rsvp-card">
          <span className="eyebrow">RSVP</span>
          <h2>On a hâte de vous retrouver</h2>
          <p>
            Remplace ce bouton par un Google Form, Typeform ou un lien mailto selon ton besoin.
          </p>
          <a
            className="button button-primary"
            href="mailto:bonjour@mariage.fr?subject=RSVP%20Mariage%20Camille%20et%20Jules"
          >
            Répondre par email
          </a>
        </div>
      </section>
    </main>
  );
}
