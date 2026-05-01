import { Link } from "react-router-dom";
import Header from "../../layout/Header/Header";
import Footer from "../../layout/Footer/Footer";
import CTA from "../../components/CTA/CTA";
import { useReveal } from "../../hooks/useReveal";
import "./CommunityManagement.scss";

export default function CommunityManagement() {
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
              <span className="service-hero__breadcrumb-current">Community management</span>
            </nav>

            <p className="service-hero__label">Nos expertises — 03</p>

            <h1 className="service-hero__title">
              <span className="service-hero__title-line1">Community</span>
              <span className="service-hero__title-line2">management</span>
            </h1>

            <p className="service-hero__description">
              Être présent sur les réseaux sociaux ne suffit plus. Il faut y être juste. Chez Rise Up Communication, nous faisons du community management un prolongement stratégique de votre image de marque.
            </p>

            <div className="service-hero__actions">
              <CTA
                label="Demander un devis"
                subject="Demande de devis — Community management"
                domain="le community management et la gestion des réseaux sociaux"
              />
              <a href="#approche" className="service-hero__scroll-link">
                En savoir plus <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>

          <div className="service-hero__visual" aria-hidden="true">
            <div className="service-hero__card">
              <img src="/images/comunitym.jpg" alt="" />
            </div>
          </div>

        </div>
      </section>

      {/* ── Notre approche ── */}
      <section className="service-approche" id="approche">
        <div className="service-approche__inner">

          <div className="service-approche__left reveal-block">
            <p className="service-approche__label">Notre approche</p>
            <h2 className="service-approche__title">Ce que nous<br />faisons</h2>
            <span className="service-approche__underline" aria-hidden="true" />
          </div>

          <div className="service-approche__right reveal-block reveal-block--delay-1">
            <p className="service-approche__text">
              Chaque publication, chaque mot, chaque rythme de diffusion doit faire sens. Nous ne postons pas pour publier. Nous construisons une cohérence.
            </p>

            <p className="service-approche__text">
              Notre approche du community management repose sur trois piliers : la clarté du message, la régularité de la présence et la pertinence de l'engagement. Nous définissons avec vous une ligne éditoriale solide, fidèle à votre univers. Nous choisissons les bons canaux selon vos objectifs, vos publics et le ton qui vous correspond. Instagram, LinkedIn, TikTok ou Facebook deviennent alors des terrains d'expression maîtrisés.
            </p>

            <blockquote className="service-approche__blockquote">
              "Du planning éditorial à la création de contenu, de la rédaction à la modération, nous assurons une gestion complète de vos réseaux sociaux. Mais toujours avec méthode. Chaque publication répond à une stratégie. Chaque visuel incarne une intention."
            </blockquote>

            <p className="service-approche__text">
              Votre communication digitale ne doit pas être un bruit de fond, mais un fil rouge.
            </p>

            <p className="service-approche__text">
              Nous accompagnons les marques, entreprises et institutions qui souhaitent construire une présence digitale professionnelle, durable et cohérente. Pas une vitrine brillante, mais une image claire, incarnée, alignée.
            </p>

            <p className="service-approche__text">
              Car bien gérer ses réseaux sociaux, c'est avant tout savoir ce que l'on veut dire, à qui, et pourquoi.
            </p>
          </div>

        </div>
      </section>

      {/* ── Conseil en communication ── */}
      <section className="cm-conseil">
        <div className="cm-conseil__inner">

          <div className="cm-conseil__header reveal-block">
            <p className="service-approche__label">Au-delà des réseaux</p>
            <h2 className="cm-conseil__title">Conseil en<br />communication</h2>
            <span className="service-approche__underline" aria-hidden="true" />
          </div>

          <div className="cm-conseil__body reveal-block reveal-block--delay-1">
            <p className="service-approche__text">
              Communiquer, ce n'est pas seulement prendre la parole. C'est savoir pourquoi on parle, à qui, et comment. Chez Rise Up Communication, notre mission en tant que consultant communication est simple : aider les marques à structurer un message juste, cohérent, et durable.
            </p>

            <p className="service-approche__text">
              Nous intervenons là où il y a du flou, des contradictions, ou une perte de sens. Notre accompagnement en conseil en communication ne repose pas sur des présentations remplies de jargon. Il s'appuie sur l'écoute, la méthode, et une volonté constante de simplifier. Ce que nous cherchons, c'est l'essence de votre discours, la cohérence de votre identité, et la clarté de votre positionnement.
            </p>

            <blockquote className="service-approche__blockquote">
              "Chaque projet débute par une phase d'audit et d'échange. Nous analysons vos supports, vos usages, votre tonalité actuelle, vos besoins réels. Puis nous co-construisons une stratégie de communication alignée avec votre ADN, vos objectifs, et vos ressources."
            </blockquote>

            <p className="service-approche__text">
              Pas de recette préfabriquée. Seulement des décisions structurées, compréhensibles, et utiles.
            </p>

            <p className="service-approche__text">
              Nous accompagnons des entreprises et des organisations qui ont conscience que leur image mérite mieux qu'une simple présence. Le rôle d'un consultant communication n'est pas de parler à votre place. C'est de vous aider à savoir quoi dire, quand, et avec quel impact.
            </p>

            <p className="service-approche__text">
              Si vous ressentez le besoin de clarifier votre communication, de prendre de la hauteur, ou de vous recentrer, alors il est peut-être temps de poser les bases.
            </p>

            <blockquote className="service-approche__blockquote">
              "Faites le choix d'un conseil en communication sincère, exigeant, et sur mesure. Prenons le temps d'aligner votre parole avec ce que vous êtes."
            </blockquote>
          </div>

        </div>
      </section>

      {/* ── CTA final ── */}
      <section className="service-cta reveal-block">
        <p className="service-cta__label">Lançons votre projet</p>
        <h2 className="service-cta__title">
          <span className="service-cta__title-line1">Vous cherchez un accompagnement</span>
          <span className="service-cta__title-line2">qui va au-delà des likes&nbsp;?</span>
        </h2>
        <p className="service-cta__text">
          Prenons le temps de structurer votre présence digitale.
        </p>
        <CTA
          label="Demander un devis"
          subject="Demande de devis — Community management"
          domain="le community management et la gestion des réseaux sociaux"
        />
      </section>

      <Footer />
    </div>
  );
}
