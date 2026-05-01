import { Link } from "react-router-dom";
import Header from "../../layout/Header/Header";
import Footer from "../../layout/Footer/Footer";
import CTA from "../../components/CTA/CTA";
import { useReveal } from "../../hooks/useReveal";
import "./Consulting.scss";

export default function Consulting() {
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
              <span className="service-hero__breadcrumb-current">Consulting</span>
            </nav>

            <p className="service-hero__label">Nos expertises — 05</p>

            <h1 className="service-hero__title">
              <span className="service-hero__title-line1">Conseil en</span>
              <span className="service-hero__title-line2">communication</span>
            </h1>

            <p className="service-hero__description">
              Une communication forte commence par une intention claire. Chez Rise Up Communication, nous accompagnons les marques et les structures qui souhaitent structurer leur parole, clarifier leur posture, et construire une stratégie cohérente sur le long terme.
            </p>

            <div className="service-hero__actions">
              <CTA
                label="Demander un accompagnement"
                subject="Demande d'accompagnement — Consulting"
                domain="le conseil en communication et la stratégie de marque"
              />
              <a href="#approche" className="service-hero__scroll-link">
                En savoir plus <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>

          <div className="service-hero__visual" aria-hidden="true">
            <div className="service-hero__card">
              <img src="/images/Consulting.jpg" alt="" />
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
              Notre rôle en tant que consultant communication est simple : créer du recul, poser les bonnes questions, et transformer une présence floue en une ligne claire. Nous intervenons dès le début d'un projet, ou en phase de repositionnement, pour vous aider à décider quoi dire, comment, et pourquoi.
            </p>

            <p className="service-approche__text">
              Le conseil en communication s'appuie d'abord sur l'écoute. Nous analysons votre écosystème, vos supports, votre identité actuelle. Puis nous structurons une réponse adaptée à votre rythme, vos contraintes, vos ambitions. Une stratégie lisible, opérationnelle, fidèle à ce que vous êtes.
            </p>

            <blockquote className="service-approche__blockquote">
              "Nous ne cherchons pas à en faire plus. Nous cherchons à faire juste."
            </blockquote>

            <p className="service-approche__text">
              Ce que vous dites construit ce que l'on perçoit de vous. C'est pourquoi chaque mot compte. Chaque silence aussi.
            </p>

            <p className="service-approche__text">
              Un accompagnement en conseil en communication, c'est un temps d'alignement. Une manière de remettre à plat pour repartir sur une base solide.
            </p>

            <blockquote className="service-approche__blockquote">
              "Vous n'avez pas besoin de bruit supplémentaire. Vous avez besoin d'une direction qui vous ressemble."
            </blockquote>
          </div>

        </div>
      </section>

      {/* ── CTA final ── */}
      <section className="service-cta reveal-block">
        <p className="service-cta__label">Lançons votre projet</p>
        <h2 className="service-cta__title">
          <span className="service-cta__title-line1">Prêt à clarifier</span>
          <span className="service-cta__title-line2">votre communication&nbsp;?</span>
        </h2>
        <p className="service-cta__text">
          Prenons le temps de poser les bases ensemble — avec méthode, écoute et exigence.
        </p>
        <CTA
          label="Demander un accompagnement"
          subject="Demande d'accompagnement — Consulting"
          domain="le conseil en communication et la stratégie de marque"
        />
      </section>

      <Footer />
    </div>
  );
}
