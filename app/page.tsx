import Image from "next/image";
import Accommodations from "@/components/Accommodations";
import Chapter, { Sprig } from "@/components/Chapter";
import Countdown from "@/components/Countdown";
import Nav from "@/components/Nav";
import Parkings from "@/components/Parkings";
import RsvpForm from "@/components/RsvpForm";
import { accommodations, accommodationsSource, links, programme, wedding } from "@/lib/content";

const photos = [
  { src: "/photocouple3.jpeg", alt: "Valentine et Thomas dans le désert" },
  { src: "/photocouple5.jpeg", alt: "Valentine et Thomas sur un bateau" },
  { src: "/photocouple2.jpeg", alt: "Valentine et Thomas à table" },
];

export default function Home() {
  const { venue } = wedding;

  return (
    <>
      <Nav />
      <main>
        {/* ——— Accueil ——— */}
        <section id="accueil" className="hero">
          <div className="hero-wreath">
            <Image src="/logo.png" alt="" fill priority sizes="(max-width: 640px) 96vw, 640px" className="hero-wreath-img" aria-hidden />
            <div className="hero-center">
              <p className="kicker">Nous nous marions</p>
              <h1 className="script hero-names">
                {wedding.bride}
                <span className="hero-amp">&</span>
                {wedding.groom}
              </h1>
              <p className="hero-date">{wedding.dateLabel}</p>
              <p className="hero-place">
                {venue.name}
                <span className="hero-place-city"> · Saint-Jean-le-Thomas</span>
              </p>
            </div>
          </div>
          <Countdown dateISO={wedding.dateISO} />
          <div className="hero-actions">
            <a className="button button-primary" href="#reponse">
              Répondre à l’invitation
            </a>
            <a className="button button-ghost" href="#programme">
              Découvrir le week-end
            </a>
            <a className="button button-ghost" href={links.giftList} target="_blank" rel="noreferrer">
              Participer à la cagnotte ↗
            </a>
          </div>
        </section>

        {/* ——— Mot d’accueil ——— */}
        <section className="welcome">
          <div className="container welcome-grid">
            <div className="welcome-text">
              <p className="script welcome-lead">Plus de sept ans d’aventures déjà…</p>
              <p>
                … et nous voilà prêts à unir nos vies. Nous serions si heureux de partager ce moment avec vous, le temps d’un
                week-end en baie du Mont-Saint-Michel.
              </p>
              <p>
                Vous trouverez ici tout ce qu’il faut savoir : le programme, la route jusqu’au château, où dormir à deux pas,
                et le formulaire pour nous confirmer votre présence.
              </p>
              <p className="signature script">Valentine & Thomas</p>
            </div>
            <div className="welcome-photos">
              {photos.map((p, i) => (
                <div key={p.src} className={`polaroid polaroid-${i + 1}`}>
                  <Image src={p.src} alt={p.alt} fill sizes="(max-width: 768px) 60vw, 300px" className="cover" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ——— 01 Programme ——— */}
        <Chapter
          id="programme"
          number="01"
          kicker="Le programme"
          title="Un week-end en deux temps"
          intro={<p>La cérémonie, la fête et le brunch ont tous lieu au Château Les Hauts.</p>}
          tone="cream"
        >
          <div className="programme">
            {programme.map((day) => (
              <article key={day.day} className="programme-day">
                <header>
                  <h3 className="script">{day.day}</h3>
                  <span>{day.date}</span>
                </header>
                <ol className="timeline">
                  {day.items.map((item) => (
                    <li key={item.time}>
                      <span className="timeline-time">{item.time}</span>
                      <div>
                        <h4>{item.title}</h4>
                        <p>{item.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </article>
            ))}
          </div>
        </Chapter>

        {/* ——— 02 Le lieu ——— */}
        <Chapter
          id="lieu"
          number="02"
          kicker="Le lieu"
          title="Château Les Hauts"
          intro={<p>Une maison sur les hauteurs de Saint-Jean-le-Thomas, face au Mont-Saint-Michel.</p>}
        >
          <div className="venue">
            <figure className="venue-photo">
              <Image src="/vue_mtstmichel.jpeg" alt="Vue sur le Mont-Saint-Michel depuis le Château Les Hauts" fill sizes="(max-width: 900px) 100vw, 560px" className="cover" />
              <figcaption>La vue depuis le château · © Château Les Hauts</figcaption>
            </figure>
            <div className="venue-info">
              <div className="info-block">
                <h3>Adresse</h3>
                <p>
                  {venue.name}
                  <br />
                  {venue.street}
                  <br />
                  {venue.city}
                </p>
                <div className="link-row">
                  <a className="button button-small" href={venue.mapsUrl} target="_blank" rel="noreferrer">
                    Google Maps ↗
                  </a>
                  <a className="button button-small button-ghost" href={venue.wazeUrl} target="_blank" rel="noreferrer">
                    Waze ↗
                  </a>
                </div>
              </div>
              <div className="info-block">
                <h3>Se garer</h3>
                <p>
                  Le château n’a pas de parking pour les invités : garez-vous sur l’un des parkings du village (voir
                  ci-dessous) et finissez le chemin à pied. L’accueil commence à <strong>15h30</strong> : gardez un peu de
                  marge pour être bien installés avant la cérémonie, à <strong>16h</strong>.
                </p>
                <p>
                  Vous dormez à Saint-Jean-le-Thomas ? Laissez la voiture à votre hébergement : tout se fait à pied, et vous
                  pourrez profiter de la soirée sans penser au retour.
                </p>
              </div>
              <div className="info-block">
                <h3>Venir</h3>
                <ul className="travel">
                  <li>
                    <strong>En voiture.</strong> Environ 3h30 depuis Paris (A13 puis A84), 1h depuis Rennes ou Caen par l’A84.
                    Le village est à une vingtaine de minutes de Granville comme d’Avranches.
                  </li>
                  <li>
                    <strong>En train.</strong> Des TGV directs relient Paris-Montparnasse à Granville en un peu plus de 3h. La
                    gare d’Avranches est desservie par les TER régionaux. Comptez ensuite 20 minutes en voiture ou en taxi.
                  </li>
                  <li>
                    <strong>En car.</strong> La ligne Nomad 308 (Granville – Mont-Saint-Michel) s’arrête à Saint-Jean-le-Thomas
                    (arrêts « Jardin public » et « Relais St-Michel »). Horaires sur{" "}
                    <a href="https://nomad.normandie.fr" target="_blank" rel="noreferrer">
                      nomad.normandie.fr
                    </a>
                    .
                  </li>
                  <li>
                    <strong>En avion.</strong> L’aéroport le plus proche est celui de Rennes, à environ 1h de route.
                  </li>
                </ul>
                <p className="small">Pensez au covoiturage entre invités, surtout depuis la gare.</p>
              </div>
            </div>
          </div>
          <Parkings />
        </Chapter>

        {/* ——— 03 Hébergements ——— */}
        <Chapter
          id="hebergements"
          number="03"
          kicker="Où dormir"
          title="Hébergements à pied du château"
          intro={
            <p>
              Plus de 380 couchages se trouvent à moins de quinze minutes à pied, des chambres d’hôtes au camping. Pensez à réserver tôt :
              septembre est encore une belle saison en baie.
            </p>
          }
          tone="cream"
        >
          <Accommodations items={accommodations} />
          <p className="source">
            Liste tenue à jour par la commune :{" "}
            <a href={accommodationsSource} target="_blank" rel="noreferrer">
              saintjeanlethomas.com ↗
            </a>
          </p>
        </Chapter>

        {/* ——— 04 Réponse ——— */}
        <Chapter
          id="reponse"
          number="04"
          kicker="Votre réponse"
          title="Serez-vous des nôtres ?"
          intro={
            <p>
              Une réponse par foyer suffit. N’oubliez pas de nous signaler vos <strong>allergies</strong> et vos{" "}
              <strong>régimes particuliers</strong> : nous les transmettrons au traiteur.
            </p>
          }
        >
          <div className="rsvp-card">
            <RsvpForm />
          </div>
        </Chapter>

        {/* ——— 05 Liste de mariage ——— */}
        <Chapter id="liste" number="05" kicker="Liste de mariage" title="Un petit coup de pouce" tone="cream">
          <div className="gift">
            <p>
              Votre présence est notre plus beau cadeau. Si vous souhaitez nous gâter malgré tout, nous avons préparé une liste
              de mariage ainsi qu’une cagnotte en ligne.
            </p>
            <a className="button button-primary" href={links.giftList} target="_blank" rel="noreferrer">
              Voir la liste et la cagnotte ↗
            </a>
            <p className="small">Sur le site Un grand jour.</p>
          </div>
        </Chapter>

        {/* ——— 06 Photos ——— */}
        <Chapter
          id="photos"
          number="06"
          kicker="Souvenirs"
          title="Les photos"
          intro={<p>Avant, pendant, après : partageons nos plus belles images.</p>}
        >
          <div className="photo-cards">
            <article className="photo-card">
              <span className="photo-card-tag">Avant le mariage</span>
              <h3>Nous, avant le grand jour</h3>
              <p>Quelques souvenirs de nos années ensemble, à feuilleter en attendant septembre.</p>
              <DriveLink href={links.photosBefore} label="Ouvrir l’album" />
            </article>
            <article className="photo-card">
              <span className="photo-card-tag">Pendant & après</span>
              <h3>Vos photos du week-end</h3>
              <p>Déposez vos photos et vidéos du week-end dans notre album partagé : nous avons hâte de voir le mariage à travers vos yeux.</p>
              <DriveLink href={links.photosWedding} label="Ajouter mes photos" />
            </article>
          </div>
        </Chapter>
      </main>

      <footer className="footer">
        <Sprig />
        <p className="script footer-names">Valentine & Thomas</p>
        <p>
          {wedding.weekendLabel} · {venue.name}, Saint-Jean-le-Thomas
        </p>
        <a href="#accueil" className="small">
          Revenir en haut ↑
        </a>
      </footer>
    </>
  );
}

function DriveLink({ href, label }: { href: string; label: string }) {
  if (!href) return <span className="soon">Lien disponible prochainement</span>;
  return (
    <a className="button button-small" href={href} target="_blank" rel="noreferrer">
      {label} ↗
    </a>
  );
}
