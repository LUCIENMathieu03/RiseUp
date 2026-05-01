import { Link } from "react-router-dom";
import Header from "../../layout/Header/Header";
import Footer from "../../layout/Footer/Footer";
import CTA from "../../components/CTA/CTA";
import { useReveal } from "../../hooks/useReveal";
import "./SupportCommunication.scss";

export default function SupportCommunication() {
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
              <span className="service-hero__breadcrumb-current">Support de communication</span>
            </nav>

            <p className="service-hero__label">Nos expertises — 01</p>

            <h1 className="service-hero__title">
              <span className="service-hero__title-line1">Support de</span>
              <span className="service-hero__title-line2">communication</span>
            </h1>

            <p className="service-hero__description">
              Un support de communication efficace ne se résume pas à son format. Il véhicule une image, prolonge un
              message, renforce une perception. Chez Rise Up Communication, nous créons des supports imprimés sur
              mesure, pensés pour refléter l'identité de votre marque avec clarté et cohérence.
            </p>

            <div className="service-hero__actions">
              <CTA
                label="Demander un devis"
                subject="Demande de devis — Support de communication"
                domain="la création de supports de communication (flyers, affiches, plaquettes...)"
              />
              <a href="#approche" className="service-hero__scroll-link">
                En savoir plus <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>

          <div className="service-hero__visual" aria-hidden="true">
            <div className="service-hero__card">
              <img src="/images/support de communication.png" alt="" />
            </div>
          </div>
        </div>
      </section>

      {/* ── Notre approche ── */}
      <section className="service-approche" id="approche">
        <div className="service-approche__inner">
          <div className="service-approche__left reveal-block">
            <p className="service-approche__label">Notre approche</p>
            <h2 className="service-approche__title">
              Ce que nous
              <br />
              faisons
            </h2>
            <span className="service-approche__underline" aria-hidden="true" />
          </div>

          <div className="service-approche__right reveal-block reveal-block--delay-1">
            <p className="service-approche__text">
              Nous intervenons sur la création de supports de communication variés. Cartes de visite, flyers,
              plaquettes, affiches, dépliants, signalétique, objets personnalisés. Chaque élément est conçu pour
              s'intégrer dans une stratégie globale. Le fond, la forme et la finition sont pensés ensemble pour un
              résultat cohérent, utile et durable.
            </p>

            <blockquote className="service-approche__blockquote">
              "Un support print est souvent le premier contact physique entre votre marque et son public. Il doit
              marquer sans forcer, informer sans surcharger, convaincre sans détour."
            </blockquote>

            <p className="service-approche__text">
              C'est pourquoi notre approche repose sur l'écoute, la direction artistique et le choix des bons matériaux.
              Nous ne parlons pas uniquement de papier, mais d'impact réel.
            </p>
            <p className="service-approche__text">
              Du conseil stratégique à la création graphique, en passant par la production, chaque étape est accompagnée
              avec exigence. Nos supports imprimés ne sont pas standardisés. Ils sont adaptés à vos usages, à vos
              contraintes et à l'expérience que vous souhaitez offrir.
            </p>
            <p className="service-approche__text">
              Créer des supports de communication, c'est rendre vos messages visibles, tangibles, mémorables. C'est
              faire en sorte que chaque pièce porte votre image avec précision et maîtrise.
            </p>
          </div>
        </div>
      </section>

      {/* ── CTA final ── */}
      <section className="service-cta reveal-block">
        <p className="service-cta__label">Lançons votre projet</p>
        <h2 className="service-cta__title">
          <span className="service-cta__title-line1">Vous souhaitez créer des supports</span>
          <span className="service-cta__title-line2">cohérents et durables&nbsp;?</span>
        </h2>
        <p className="service-cta__text">Nous vous accompagnons à chaque étape, de l'idée au rendu final.</p>
        <CTA
          label="Demander un devis"
          subject="Demande de devis — Support de communication"
          domain="la création de supports de communication (flyers, affiches, plaquettes...)"
        />
      </section>

      <Footer />
    </div>
  );
}
