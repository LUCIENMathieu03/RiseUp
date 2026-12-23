import { Link } from "react-router-dom";
import Header from "../../layout/Header/Header";
import Footer from "../../layout/Footer/Footer";
import CTA from "../../components/CTA/CTA";
import { useReveal } from "../../hooks/useReveal";
import "./IdentiteVisuelle.scss";

export default function IdentiteVisuelle() {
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
              <span className="service-hero__breadcrumb-current">Identité visuelle</span>
            </nav>

            <p className="service-hero__label">Nos expertises </p>

            <h1 className="service-hero__title">
              <span className="service-hero__title-line1">Identité</span>
              <span className="service-hero__title-line2">visuelle</span>
            </h1>

            <p className="service-hero__description">
              L'identité visuelle est l'un des fondements visibles de toute stratégie de communication cohérente. Chez
              Rise up Communication, chaque visuel est conçu comme un prolongement direct de votre message.
            </p>

            <div className="service-hero__actions">
              <CTA label="Demander un devis" to="/votre-projet?service=identite-visuelle" />
            </div>
          </div>

          <div className="service-hero__visual" aria-hidden="true">
            <div className="service-hero__card">
              <img src="/images/identité visuelle.jpg" alt="" />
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
            <blockquote className="service-approche__blockquote">
              "Notre méthode repose sur l'écoute et la précision. Comprendre ce que vous souhaitez transmettre. Traduire
              visuellement votre message. Choisir la bonne typographie, le bon rythme, les bons contrastes."
            </blockquote>

            <p className="service-approche__text">
              L'identité visuelle devient alors un langage en soi. Elle permet de poser un cadre clair, de créer une
              hiérarchie naturelle, de transmettre une émotion sans surcharge.
            </p>

            <p className="service-approche__text">
              Nous travaillons sur tous types de supports de communication visuelle, avec la même exigence de cohérence.
              Du print au digital, chaque création est conçue pour durer, s'intégrer à votre univers, et rendre votre
              communication plus fluide.
            </p>

            <p className="service-approche__text">
              Créer, pour nous, c'est simplifier. C'est faire le tri. Mettre en forme l'essentiel.
            </p>

            <blockquote className="service-approche__blockquote">
              "Votre message mérite une identité visuelle qui ne se contente pas d'attirer l'œil. Il mérite un design
              qui raconte, structure et incarne ce que vous êtes."
            </blockquote>
          </div>
        </div>
      </section>

      {/* ── CTA final ── */}
      <section className="service-cta reveal-block">
        <p className="service-cta__label">Lançons votre projet</p>
        <h2 className="service-cta__title">
          <span className="service-cta__title-line1">Votre message mérite</span>
          <span className="service-cta__title-line2">un design qui incarne ce que vous êtes.</span>
        </h2>
        <p className="service-cta__text">Du print au digital, nous concevons des visuels alignés à votre identité.</p>
        <CTA label="Demander un devis" to="/votre-projet?service=identite-visuelle" />
      </section>

      <Footer />
    </div>
  );
}
