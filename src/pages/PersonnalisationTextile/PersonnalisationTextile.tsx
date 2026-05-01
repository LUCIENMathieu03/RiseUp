import { Link } from "react-router-dom";
import Header from "../../layout/Header/Header";
import Footer from "../../layout/Footer/Footer";
import CTA from "../../components/CTA/CTA";
import { useReveal } from "../../hooks/useReveal";
import "./PersonnalisationTextile.scss";

export default function PersonnalisationTextile() {
  useReveal();
  return (
    <div className="page-service">
      <Header />

      {/* ── Hero ── */}
      <section className="service-hero">
        <div className="service-hero__inner">

          <div className="service-hero__content">
            <nav className="service-hero__breadcrumb" aria-label="Fil d'Ariane">
              <Link to="/">Accueil</Link>
              <span aria-hidden="true">›</span>
              <span>Nos services</span>
              <span aria-hidden="true">›</span>
              <span className="service-hero__breadcrumb-current">Personnalisation textile</span>
            </nav>

            <p className="service-hero__label">Nos expertises — 02</p>

            <h1 className="service-hero__title">
              <span className="service-hero__title-line1">Personnalisation</span>
              <span className="service-hero__title-line2">textile</span>
            </h1>

            <p className="service-hero__description">
              Broderie, sérigraphie, DTF — trois techniques, une seule exigence : faire de chaque textile un vecteur d'image fidèle à votre identité. Chez Rise Up Communication, chaque pièce est pensée pour durer et transmettre vos valeurs.
            </p>

            <div className="service-hero__actions">
              <CTA
                label="Demander un devis"
                subject="Demande de devis — Personnalisation textile"
                domain="la personnalisation textile (broderie, sérigraphie, DTF)"
              />
              <a href="#broderie" className="service-hero__scroll-link">
                Découvrir nos techniques <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>

          <div className="service-hero__visual" aria-hidden="true">
            <div className="service-hero__card">
              <img src="/images/persotextile.png" alt="" />
            </div>
          </div>

        </div>
      </section>

      {/* ── Navigation techniques ── */}
      <nav className="pt-nav" aria-label="Techniques de personnalisation">
        <a href="#broderie" className="pt-nav__item">Broderie</a>
        <a href="#serigraphie" className="pt-nav__item">Sérigraphie</a>
        <a href="#dtf" className="pt-nav__item">DTF</a>
      </nav>

      {/* ── Broderie ── */}
      <section className="pt-technique" id="broderie">
        <div className="pt-technique__inner">

          <div className="pt-technique__header reveal-block">
            <p className="pt-technique__label">Technique — 01</p>
            <h2 className="pt-technique__title">Broderie</h2>
            <span className="pt-technique__underline" aria-hidden="true" />
            <p className="pt-technique__intro">
              La broderie est l'une des formes les plus élégantes et durables de la personnalisation textile. Chez Rise up Communication, nous proposons un service de broderie professionnelle sur mesure, conçu pour celles et ceux qui recherchent une personnalisation haut de gamme, cohérente et fidèle à leur image.
            </p>
          </div>

          <div className="pt-technique__body reveal-block reveal-block--delay-1">
            <div className="pt-technique__text">
              <p>
                Chaque broderie textile que nous réalisons est le résultat d'un accompagnement attentif, depuis la sélection du support jusqu'au moindre détail de réalisation. Nous brodons sur une large gamme de textiles : t-shirts, sweats, polos, vestes, tote bags ou vêtements professionnels. Toutes nos personnalisations sont effectuées dans notre <strong>atelier de broderie</strong> en lien avec des partenaires certifiés, reconnus pour la qualité de leur savoir-faire.
              </p>
              <p>
                La broderie textile offre un rendu unique, en relief, avec une excellente tenue dans le temps. Contrairement à d'autres techniques de marquage, elle confère un aspect structurant à votre communication visuelle. Elle valorise les logos, sublime les visuels simples, et inscrit durablement votre identité sur le textile. C'est une solution privilégiée pour les marques, institutions ou entreprises qui veulent associer durabilité, visibilité et exigence.
              </p>
              <p>
                Toutes les matières ne sont pas adaptées à la broderie : nous vous conseillons selon le support, l'usage, le rendu souhaité et la complexité du motif. Notre rôle est de vous guider, de la maquette à la broderie finale, avec transparence et précision.
              </p>
              <blockquote className="pt-technique__blockquote">
                "Rise Up Communication ne propose pas simplement un service de broderie textile personnalisée. Nous faisons de chaque pièce un vecteur d'image, pensé pour durer et transmettre vos valeurs."
              </blockquote>
            </div>

            <div className="pt-technique__media">
              {/* Emplacement logotypes DST — exemples de réalisations passées */}
              <div className="pt-media-placeholder">
                <span>Logotypes DST / réalisations à insérer</span>
              </div>
              {/* Emplacement photos réalisations */}
              <div className="pt-media-placeholder pt-media-placeholder--tall">
                <span>Photos réalisations à insérer</span>
              </div>
            </div>
          </div>

          {/* Storytelling : du croquis à la broderie */}
          <div className="pt-technique__story reveal-block reveal-block--delay-2">
            <p className="pt-technique__story-label">La naissance du projet</p>
            <div className="pt-technique__story-steps">
              <div className="pt-technique__story-step">
                <span className="pt-technique__story-num">01</span>
                <p className="pt-technique__story-title">Le brief</p>
                <p className="pt-technique__story-text">Échange, écoute et définition de vos besoins.</p>
              </div>
              <div className="pt-technique__story-step">
                <span className="pt-technique__story-num">02</span>
                <p className="pt-technique__story-title">Les croquis</p>
                <p className="pt-technique__story-text">Premières esquisses et directions artistiques.</p>
              </div>
              <div className="pt-technique__story-step">
                <span className="pt-technique__story-num">03</span>
                <p className="pt-technique__story-title">L'illustration</p>
                <p className="pt-technique__story-text">Vectorisation et mise au point du motif final.</p>
              </div>
              <div className="pt-technique__story-step">
                <span className="pt-technique__story-num">04</span>
                <p className="pt-technique__story-title">La broderie</p>
                <p className="pt-technique__story-text">Réalisation en atelier, contrôle qualité et livraison.</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ── Sérigraphie ── */}
      <section className="pt-technique pt-technique--alt" id="serigraphie">
        <div className="pt-technique__inner">

          <div className="pt-technique__header reveal-block">
            <p className="pt-technique__label">Technique — 02</p>
            <h2 className="pt-technique__title">Sérigraphie</h2>
            <span className="pt-technique__underline" aria-hidden="true" />
            <p className="pt-technique__intro">
              La sérigraphie est l'une des techniques les plus fiables et précises pour l'impression textile. Chez Rise Up Communication, nous l'utilisons pour ce qu'elle est : une solution directe, structurée, idéale pour des visuels nets, des couleurs franches et une communication durable.
            </p>
          </div>

          <div className="pt-technique__body pt-technique__body--reverse reveal-block reveal-block--delay-1">
            <div className="pt-technique__media">
              {/* Emplacement image sérigraphie */}
              <div className="pt-media-placeholder pt-media-placeholder--tall">
                <span>Image à insérer</span>
              </div>
            </div>

            <div className="pt-technique__text">
              <p>
                Nous proposons la sérigraphie textile sur une grande variété de supports : t-shirts, sweats, tote bags, vêtements corporate ou événementiels. Chaque projet est étudié selon ses contraintes, ses usages, ses attentes. Nos équipes vous guident dans le choix du textile, du grammage, du visuel et des encres les mieux adaptées. Car une impression en sérigraphie ne s'improvise pas : elle se prépare avec soin, en tenant compte de la matière, de la répétition des lavages et de l'impact visuel recherché.
              </p>
              <p>
                La sérigraphie sur t-shirt est particulièrement adaptée aux moyennes et grandes séries. Son rendu précis, sa tenue dans le temps et son efficacité la rendent idéale pour vos opérations de visibilité ou vos vêtements de représentation. Que vous ayez besoin d'un logo monochrome discret ou d'un visuel coloré impactant, nous adaptons notre approche. L'objectif n'est pas de faire beaucoup : c'est de faire juste.
              </p>
              <blockquote className="pt-technique__blockquote">
                "Notre atelier de sérigraphie textile, en lien avec des partenaires experts, permet une production fluide, fiable et rapide. Tout est pensé pour que la qualité reste constante, du premier au dernier textile."
              </blockquote>
            </div>
          </div>

        </div>
      </section>

      {/* ── DTF ── */}
      <section className="pt-technique" id="dtf">
        <div className="pt-technique__inner">

          <div className="pt-technique__header reveal-block">
            <p className="pt-technique__label">Technique — 03</p>
            <h2 className="pt-technique__title">DTF</h2>
            <span className="pt-technique__underline" aria-hidden="true" />
            <p className="pt-technique__intro">
              L'impression DTF est une technique de marquage textile moderne, précise et particulièrement polyvalente. Chez Rise Up Communication, nous la proposons pour ce qu'elle est : une méthode souple, idéale pour les visuels complexes, les dégradés, les petites séries et les supports multiples.
            </p>
          </div>

          <div className="pt-technique__body reveal-block reveal-block--delay-1">
            <div className="pt-technique__text">
              <p>
                DTF signifie "Direct To Film" : un visuel est imprimé sur un film transparent, puis transféré à chaud sur le textile. Cette méthode garantit des couleurs nettes, un excellent niveau de détail, et une tenue solide au lavage. C'est une solution idéale pour les visuels à haute définition, les illustrations pleines de nuances, ou les compositions colorées qui ne peuvent pas être brodées ou sérigraphiées avec précision.
              </p>
              <p>
                Nous réalisons l'impression DTF sur tous types de textiles : coton, polyester, tissus techniques ou mixtes. Cette technique s'adapte aussi bien aux t-shirts et sweats qu'aux vestes ou accessoires. Elle permet une production rapide, sans minimum de quantité, avec un rendu souple et agréable au toucher.
              </p>
              <p>
                Notre approche reste la même : conseil, écoute, rigueur. Nous accompagnons chaque projet pour choisir le bon textile, le bon format, les bonnes finitions. Nous veillons à ce que chaque impression DTF serve votre image, de façon cohérente et durable.
              </p>
              <blockquote className="pt-technique__blockquote">
                "Parce qu'une technique ne suffit pas à faire une bonne communication. Il faut la bonne méthode, le bon support, et une exécution impeccable."
              </blockquote>
            </div>

            <div className="pt-technique__media">
              {/* Emplacement vidéo DTF */}
              <div className="pt-media-placeholder pt-media-placeholder--video">
                <span>Vidéo à insérer</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ── CTA final ── */}
      <section className="service-cta reveal-block">
        <p className="service-cta__label">Lançons votre projet</p>
        <h2 className="service-cta__title">
          <span className="service-cta__title-line1">Vous souhaitez personnaliser</span>
          <span className="service-cta__title-line2">vos textiles&nbsp;?</span>
        </h2>
        <p className="service-cta__text">
          Broderie, sérigraphie ou DTF — nous vous accompagnons de l'idée à la livraison.
        </p>
        <CTA
          label="Demander un devis"
          subject="Demande de devis — Personnalisation textile"
          domain="la personnalisation textile (broderie, sérigraphie, DTF)"
        />
      </section>

      <Footer />
    </div>
  );
}
