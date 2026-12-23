import { Link, useSearchParams } from "react-router-dom";
import { useState } from "react";
import type { FormEvent } from "react";
import Header from "../../layout/Header/Header";
import Footer from "../../layout/Footer/Footer";
import { useReveal } from "../../hooks/useReveal";
import "./VotreProjet.scss";

const EMAIL = "AGENCERISEUPCOM@GMAIL.COM";

const SERVICES = [
  { id: "support-communication", label: "Supports de communication" },
  { id: "textile", label: "Personnalisation textile" },
  { id: "community-management", label: "Community management" },
  { id: "identite-visuelle", label: "Identité visuelle" },
  { id: "consulting", label: "Consulting" },
] as const;

type ServiceId = (typeof SERVICES)[number]["id"];

type FormValues = {
  nom: string;
  email: string;
  telephone: string;
  adresseFacturation: string;
  adresseLivraison: string;
  typePersonnalisation: string;
  typeTextile: string;
  quantite: string;
  nombreEmplacements: string;
  emplacements: string;
  details: string;
  projet: string;
};

type FormState = "idle" | "sent";

function buildTextileMailBody(form: FormValues) {
  return (
    `Bonjour,\n\nJe souhaite faire une demande de devis pour mon projet.\n\n` +
    `— Nom / Structure : ${form.nom}\n` +
    `— Email de contact : ${form.email}\n` +
    `— Numéro de téléphone : ${form.telephone}\n` +
    `— Adresse de livraison : ${form.adresseLivraison}\n` +
    `— Adresse de facturation (si différente) : ${form.adresseFacturation}\n` +
    `— Type de personnalisation : ${form.typePersonnalisation}\n` +
    `— Type de textile : ${form.typeTextile}\n` +
    `— Quantité : ${form.quantite}\n` +
    `— Nombre d'emplacements : ${form.nombreEmplacements}\n` +
    `— Emplacement(s) souhaité(s) : ${form.emplacements}\n\n` +
    `Détails complémentaires :\n${form.details}\n\n` +
    `Cordialement,\n${form.nom}`
  );
}

function buildSimpleMailBody(form: FormValues, serviceLabel: string) {
  return (
    `Bonjour,\n\nJe souhaite faire une demande pour : ${serviceLabel}.\n\n` +
    `— Nom / Structure : ${form.nom}\n` +
    `— Email de contact : ${form.email}\n` +
    `— Numéro de téléphone : ${form.telephone}\n\n` +
    `Mon projet :\n${form.projet}\n\n` +
    `Cordialement,\n${form.nom}`
  );
}

export default function VotreProjet() {
  useReveal();
  const [searchParams] = useSearchParams();
  const [service, setService] = useState<ServiceId>(() => {
    const fromUrl = searchParams.get("service");
    return SERVICES.find((s) => s.id === fromUrl)?.id ?? "textile";
  });
  const [form, setForm] = useState<FormValues>({
    nom: "",
    email: "",
    telephone: "",
    adresseFacturation: "",
    adresseLivraison: "",
    typePersonnalisation: "",
    typeTextile: "",
    quantite: "",
    nombreEmplacements: "",
    emplacements: "",
    details: "",
    projet: "",
  });
  const [status, setStatus] = useState<FormState>("idle");
  const [copied, setCopied] = useState<null | "email" | "subject" | "body">(null);

  const serviceLabel = SERVICES.find((s) => s.id === service)!.label;
  const mailSubject = `Demande de devis — ${serviceLabel}`;
  const mailBody = service === "textile" ? buildTextileMailBody(form) : buildSimpleMailBody(form, serviceLabel);

  function selectService(id: ServiceId) {
    setService(id);
    setStatus("idle");
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function copyToClipboard(text: string, key: "email" | "subject" | "body") {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      window.setTimeout(() => setCopied(null), 2000);
    } catch {
      setCopied(null);
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();

    const subject = encodeURIComponent(mailSubject);
    const body = encodeURIComponent(mailBody);

    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setStatus("sent");
  }

  return (
    <div className="page-service">
      <Header />

      {/* ── Formulaire de demande ── */}
      <section className="iv-contact" id="devis">
        <div className="iv-contact__inner">
          <div className="iv-contact__intro reveal-block">
            <nav className="service-hero__breadcrumb" aria-label="Fil d'Ariane">
              <Link to="/">Accueil</Link>
              <span aria-hidden="true">›</span>
              <span className="service-hero__breadcrumb-current">Votre projet</span>
            </nav>
            <p className="service-approche__label">Faire une demande</p>
            <h2 className="iv-contact__title">
              Obtenez votre
              <br />
              devis sur mesure
            </h2>
            <span className="service-approche__underline" aria-hidden="true" />
            <div className="iv-contact__fonctionnement">
              <p className="iv-contact__fonctionnement-label">Notre fonctionnement</p>
              <ul className="iv-contact__fonctionnement-list">
                <li>
                  <span className="iv-contact__step-num">01</span>
                  <span>Vous remplissez le formulaire, nous étudions votre demande sous 24 à 48 h.</span>
                </li>
                <li>
                  <span className="iv-contact__step-num">02</span>
                  <span>Vous recevez votre devis.</span>
                </li>
                <li>
                  <span className="iv-contact__step-num">03</span>
                  <span>
                    Un <strong>acompte de 50 %</strong> valide votre commande et lance la préparation du BAT.
                  </span>
                </li>
                <li>
                  <span className="iv-contact__step-num">04</span>
                  <span>Vous validez le BAT, puis nous lançons la production.</span>
                </li>
                <li>
                  <span className="iv-contact__step-num">05</span>
                  <span>
                    Le <strong>solde de 50 %</strong> est réglé à la livraison de votre commande.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="vp-form-col reveal-block reveal-block--delay-1">
          <div className="vp-tabs" role="tablist" aria-label="Type de projet">
            {SERVICES.map((s) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={service === s.id}
                className={`vp-tabs__tab ${service === s.id ? "vp-tabs__tab--active" : ""}`}
                onClick={() => selectService(s.id)}
              >
                {s.label}
              </button>
            ))}
          </div>

          <p className="vp-separator" aria-live="polite">
            <span key={service} className="vp-separator__text">{serviceLabel}</span>
          </p>

          <form className="iv-form" onSubmit={handleSubmit}>
            {status === "sent" ? (
              <div className="iv-form__success">
                <p className="iv-form__success-title">Dernière étape !</p>
                <p className="iv-form__success-text">
                  Votre client mail vient de s'ouvrir avec votre demande pré-remplie. Il ne vous reste plus qu'à envoyer
                  le mail pour finaliser votre demande. Nous reviendrons vers vous sous 24 à 48 h.
                </p>

                <div className="iv-form__fallback">
                  <p className="iv-form__fallback-intro">
                    Aucun client mail ne s'est ouvert ? Envoyez-nous simplement votre demande en copiant les
                    informations ci-dessous.
                  </p>

                  <div className="iv-form__fallback-field">
                    <span className="iv-form__fallback-label">Adresse email</span>
                    <div className="iv-form__fallback-value">
                      <span>{EMAIL}</span>
                      <button type="button" className="iv-form__copy" onClick={() => copyToClipboard(EMAIL, "email")}>
                        {copied === "email" ? "Copié ✓" : "Copier"}
                      </button>
                    </div>
                  </div>

                  <div className="iv-form__fallback-field">
                    <span className="iv-form__fallback-label">Objet</span>
                    <div className="iv-form__fallback-value">
                      <span>{mailSubject}</span>
                      <button
                        type="button"
                        className="iv-form__copy"
                        onClick={() => copyToClipboard(mailSubject, "subject")}
                      >
                        {copied === "subject" ? "Copié ✓" : "Copier"}
                      </button>
                    </div>
                  </div>

                  <div className="iv-form__fallback-field">
                    <div className="iv-form__fallback-value iv-form__fallback-value--head">
                      <span className="iv-form__fallback-label">Message</span>
                      <button
                        type="button"
                        className="iv-form__copy"
                        onClick={() => copyToClipboard(mailBody, "body")}
                      >
                        {copied === "body" ? "Copié ✓" : "Copier le message"}
                      </button>
                    </div>
                    <pre className="iv-form__fallback-body">{mailBody}</pre>
                  </div>
                </div>
              </div>
            ) : (
              <>
                <div className="iv-form__row">
                  <div className="iv-form__field">
                    <label htmlFor="nom">
                      Nom / Structure <span aria-hidden="true">*</span>
                    </label>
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
                    <label htmlFor="email">
                      Email de contact <span aria-hidden="true">*</span>
                    </label>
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
                    <label htmlFor="telephone">
                      Numéro de téléphone
                    </label>
                    <input
                      id="telephone"
                      name="telephone"
                      type="tel"
                      placeholder="Ex : 06 12 34 56 78"
                      value={form.telephone}
                      onChange={handleChange}
                    />
                  </div>
                  {service === "textile" && (
                  <div className="iv-form__field">
                    <label htmlFor="quantite">
                      Quantité <span aria-hidden="true">*</span>
                    </label>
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
                  )}
                </div>

                {service !== "textile" ? (
                <div className="iv-form__field">
                  <label htmlFor="projet">
                    Votre projet <span aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="projet"
                    name="projet"
                    rows={6}
                    required
                    value={form.projet}
                    onChange={handleChange}
                  />
                </div>
                ) : (
                <>
                <div className="iv-form__field">
                  <label htmlFor="adresseLivraison">Adresse de livraison</label>
                  <textarea
                    id="adresseLivraison"
                    name="adresseLivraison"
                    rows={2}
                    placeholder="N°, rue, code postal, ville"
                    value={form.adresseLivraison}
                    onChange={handleChange}
                  />
                </div>

                <div className="iv-form__field">
                  <label htmlFor="adresseFacturation">Adresse de facturation (si différente)</label>
                  <textarea
                    id="adresseFacturation"
                    name="adresseFacturation"
                    rows={2}
                    placeholder="À remplir uniquement si différente de l'adresse de livraison"
                    value={form.adresseFacturation}
                    onChange={handleChange}
                  />
                </div>

                <div className="iv-form__row">
                  <div className="iv-form__field">
                    <label htmlFor="typePersonnalisation">
                      Type de personnalisation <span aria-hidden="true">*</span>
                    </label>
                    <select
                      id="typePersonnalisation"
                      name="typePersonnalisation"
                      required
                      value={form.typePersonnalisation}
                      onChange={handleChange}
                    >
                      <option value="">Sélectionner…</option>
                      <option value="Broderie">Broderie</option>
                      <option value="DTF">DTF</option>
                      <option value="Sérigraphie">Sérigraphie</option>
                      <option value="Autre">Autre</option>
                    </select>
                  </div>
                  <div className="iv-form__field">
                    <label htmlFor="typeTextile">Type de textile</label>
                    <input
                      id="typeTextile"
                      name="typeTextile"
                      type="text"
                      placeholder="Ex : Sweat, Tee-Shirt, Softshell…"
                      value={form.typeTextile}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="iv-form__row">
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
                </>
                )}

                <button type="submit" className="iv-form__submit">
                  Envoyer ma demande
                </button>
              </>
            )}
          </form>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
