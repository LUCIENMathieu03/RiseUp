import { Link } from "react-router-dom";
import { useState } from "react";
import type { FormEvent } from "react";
import Header from "../../layout/Header/Header";
import Footer from "../../layout/Footer/Footer";
import CTA from "../../components/CTA/CTA";
import { useReveal } from "../../hooks/useReveal";
import "./IdentiteVisuelle.scss";

const EMAIL = "AGENCERISEUPCOM@GMAIL.COM";

type FormState = "idle" | "sent";

export default function IdentiteVisuelle() {
  useReveal();
  const [form, setForm] = useState({
    nom: "",
    email: "",
    typePersonnalisation: "",
    typeTextile: "",
    quantite: "",
    nombreEmplacements: "",
    emplacements: "",
    details: "",
  });
  const [status, setStatus] = useState<FormState>("idle");

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();

    const subject = encodeURIComponent("Demande de devis — Identité visuelle / Création graphique");
    const body = encodeURIComponent(
      `Bonjour,\n\nJe souhaite faire une demande de devis pour une création graphique.\n\n` +
      `— Nom / Structure : ${form.nom}\n` +
      `— Email de contact : ${form.email}\n` +
      `— Type de personnalisation : ${form.typePersonnalisation}\n` +
      `— Type de support / textile : ${form.typeTextile}\n` +
      `— Quantité : ${form.quantite}\n` +
      `— Nombre d'emplacements : ${form.nombreEmplacements}\n` +
      `— Emplacement(s) souhaité(s) : ${form.emplacements}\n\n` +
      `Détails complémentaires :\n${form.details}\n\n` +
      `Cordialement,\n${form.nom}`
    );

    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setStatus("sent");
  }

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

            <p className="service-hero__label">Nos expertises — 04</p>

            <h1 className="service-hero__title">
              <span className="service-hero__title-line1">Création</span>
              <span className="service-hero__title-line2">graphique</span>
            </h1>

            <p className="service-hero__description">
              La création graphique est l'un des fondements visibles de toute stratégie de communication cohérente. Chez Rise Up Communication, chaque visuel est conçu comme un prolongement direct de votre message.
            </p>

            <div className="service-hero__actions">
              <CTA
                label="Demander un devis"
                subject="Demande de devis — Identité visuelle / Création graphique"
                domain="la création graphique et l'identité visuelle"
              />
              <a href="#approche" className="service-hero__scroll-link">
                En savoir plus <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>

          <div className="service-hero__visual" aria-hidden="true">
            <div className="service-hero__card">
              <img src="/images/Idvisuelle.jpg" alt="" />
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
              Nous ne faisons pas du design pour décorer, mais pour orienter. Notre studio de création graphique conçoit des supports sur mesure, utiles, lisibles et élégants. Affiches, publications digitales, brochures, flyers, présentations, signalétique… Chaque élément graphique est aligné à votre identité et pensé pour fonctionner dans le réel.
            </p>

            <blockquote className="service-approche__blockquote">
              "Notre méthode repose sur l'écoute et la précision. Comprendre ce que vous souhaitez transmettre. Traduire visuellement votre message. Choisir la bonne typographie, le bon rythme, les bons contrastes."
            </blockquote>

            <p className="service-approche__text">
              La création graphique devient alors un langage en soi. Elle permet de poser un cadre clair, de créer une hiérarchie naturelle, de transmettre une émotion sans surcharge.
            </p>

            <p className="service-approche__text">
              Nous travaillons sur tous types de supports de communication visuelle, avec la même exigence de cohérence. Du print au digital, chaque création graphique est conçue pour durer, s'intégrer à votre univers, et rendre votre communication plus fluide.
            </p>

            <p className="service-approche__text">
              Créer, pour nous, c'est simplifier. C'est faire le tri. Mettre en forme l'essentiel.
            </p>

            <blockquote className="service-approche__blockquote">
              "Votre message mérite une création graphique qui ne se contente pas d'attirer l'œil. Il mérite un design qui raconte, structure et incarne ce que vous êtes."
            </blockquote>
          </div>

        </div>
      </section>

      {/* ── Formulaire de demande ── */}
      <section className="iv-contact" id="devis">
        <div className="iv-contact__inner">

          <div className="iv-contact__intro reveal-block">
            <p className="service-approche__label">Faire une demande</p>
            <h2 className="iv-contact__title">Obtenez votre<br />devis sur mesure</h2>
            <span className="service-approche__underline" aria-hidden="true" />
            <div className="iv-contact__fonctionnement">
              <p className="iv-contact__fonctionnement-label">Notre fonctionnement</p>
              <ul className="iv-contact__fonctionnement-list">
                <li>
                  <span className="iv-contact__step-num">01</span>
                  <span>Vous remplissez le formulaire — nous analysons votre demande sous 24 à 48 h.</span>
                </li>
                <li>
                  <span className="iv-contact__step-num">02</span>
                  <span>Nous vous envoyons un devis personnalisé adapté à votre projet.</span>
                </li>
                <li>
                  <span className="iv-contact__step-num">03</span>
                  <span><strong>50 % de la facture</strong> sont réglés avant le démarrage de la production.</span>
                </li>
                <li>
                  <span className="iv-contact__step-num">04</span>
                  <span>Les <strong>50 % restants</strong> sont réglés à la livraison de votre commande.</span>
                </li>
              </ul>
            </div>
          </div>

          <form className="iv-form reveal-block reveal-block--delay-1" onSubmit={handleSubmit} noValidate>
            {status === "sent" ? (
              <div className="iv-form__success">
                <p className="iv-form__success-title">Demande envoyée !</p>
                <p className="iv-form__success-text">Votre client mail vient de s'ouvrir avec votre demande pré-remplie. Nous reviendrons vers vous sous 24 à 48 h.</p>
              </div>
            ) : (
              <>
                <div className="iv-form__row">
                  <div className="iv-form__field">
                    <label htmlFor="nom">Nom / Structure <span aria-hidden="true">*</span></label>
                    <input
                      id="nom"
                      name="nom"
                      type="text"
                      required
                      placeholder="Votre nom ou raison sociale"
                      value={form.nom}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="iv-form__field">
                    <label htmlFor="email">Email de contact <span aria-hidden="true">*</span></label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="votremail@exemple.com"
                      value={form.email}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="iv-form__row">
                  <div className="iv-form__field">
                    <label htmlFor="typePersonnalisation">Type de personnalisation <span aria-hidden="true">*</span></label>
                    <select
                      id="typePersonnalisation"
                      name="typePersonnalisation"
                      required
                      value={form.typePersonnalisation}
                      onChange={handleChange}
                    >
                      <option value="">Sélectionner…</option>
                      <option value="Broderie">Broderie</option>
                      <option value="Sérigraphie">Sérigraphie</option>
                      <option value="DTF">DTF (Direct To Film)</option>
                      <option value="Création graphique">Création graphique</option>
                      <option value="Support print">Support print (flyer, affiche…)</option>
                      <option value="Autre">Autre</option>
                    </select>
                  </div>
                  <div className="iv-form__field">
                    <label htmlFor="typeTextile">Type de support / textile</label>
                    <input
                      id="typeTextile"
                      name="typeTextile"
                      type="text"
                      placeholder="Ex : t-shirt, sweat, tote bag, affiche…"
                      value={form.typeTextile}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="iv-form__row">
                  <div className="iv-form__field">
                    <label htmlFor="quantite">Quantité <span aria-hidden="true">*</span></label>
                    <input
                      id="quantite"
                      name="quantite"
                      type="text"
                      required
                      placeholder="Ex : 50 pièces"
                      value={form.quantite}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="iv-form__field">
                    <label htmlFor="nombreEmplacements">Nombre d'emplacements</label>
                    <input
                      id="nombreEmplacements"
                      name="nombreEmplacements"
                      type="text"
                      placeholder="Ex : 2 (poitrine + dos)"
                      value={form.nombreEmplacements}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="iv-form__field">
                  <label htmlFor="emplacements">Emplacement(s) souhaité(s)</label>
                  <input
                    id="emplacements"
                    name="emplacements"
                    type="text"
                    placeholder="Ex : poitrine gauche, dos centré, manche droite…"
                    value={form.emplacements}
                    onChange={handleChange}
                  />
                </div>

                <div className="iv-form__field">
                  <label htmlFor="details">Détails complémentaires</label>
                  <textarea
                    id="details"
                    name="details"
                    rows={5}
                    placeholder="Décrivez votre projet : couleurs, visuels, contraintes, délais souhaités…"
                    value={form.details}
                    onChange={handleChange}
                  />
                </div>

                <button type="submit" className="iv-form__submit">
                  Envoyer ma demande <span aria-hidden="true">→</span>
                </button>
              </>
            )}
          </form>

        </div>
      </section>

      {/* ── CTA final ── */}
      <section className="service-cta reveal-block">
        <p className="service-cta__label">Lançons votre projet</p>
        <h2 className="service-cta__title">
          <span className="service-cta__title-line1">Votre message mérite</span>
          <span className="service-cta__title-line2">un design qui incarne ce que vous êtes.</span>
        </h2>
        <p className="service-cta__text">
          Du print au digital, nous concevons des visuels alignés à votre identité.
        </p>
        <CTA
          label="Demander un devis"
          subject="Demande de devis — Identité visuelle / Création graphique"
          domain="la création graphique et l'identité visuelle"
        />
      </section>

      <Footer />
    </div>
  );
}
