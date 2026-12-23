/**
 * Cloudflare Pages Function : POST /api/contact
 *
 * Reçoit le formulaire de la page "Votre projet" (multipart/form-data, fichiers compris)
 * et envoie la demande par mail à Rise up Communication via l'API Resend.
 *
 * Variables à définir dans Cloudflare (Settings > Variables and Secrets) :
 *   RESEND_API_KEY  (secret)  clé API Resend
 *   MAIL_TO                   adresse qui reçoit les demandes (ex : agenceriseupcom@gmail.com)
 *   MAIL_FROM       optionnel expéditeur ; par défaut "Rise up Communication <onboarding@resend.dev>"
 *                             (à remplacer par une adresse du domaine une fois vérifié dans Resend)
 *   SEND_RECAP      optionnel "true" pour envoyer aussi un récapitulatif au visiteur
 *                             (nécessite un domaine vérifié dans Resend)
 */

type Env = {
  RESEND_API_KEY: string;
  MAIL_TO: string;
  MAIL_FROM?: string;
  SEND_RECAP?: string;
};

const DEFAULT_FROM = "Rise up Communication <onboarding@resend.dev>";
const ACCEPTED_EXTENSIONS = ["ai", "eps", "pdf", "svg", "png", "jpg", "jpeg"];
const MB = 1024 * 1024;
const MAX_FILE_SIZE = 20 * MB;
const MAX_TOTAL_SIZE = 25 * MB;

const SERVICES: Record<string, string> = {
  "support-communication": "Supports de communication",
  textile: "Personnalisation textile",
  "community-management": "Community management",
  "identite-visuelle": "Identité visuelle",
  consulting: "Consulting",
};

// Champs affichés dans le mail, dans l'ordre, selon l'onglet
const COMMON_FIELDS: [string, string][] = [
  ["nom", "Nom / Structure"],
  ["email", "Email de contact"],
  ["telephone", "Numéro de téléphone"],
];
const TEXTILE_FIELDS: [string, string][] = [
  ...COMMON_FIELDS,
  ["quantite", "Quantité"],
  ["adresseLivraison", "Adresse de livraison"],
  ["adresseFacturation", "Adresse de facturation (si différente)"],
  ["typePersonnalisation", "Type de personnalisation"],
  ["typeTextile", "Type de textile"],
  ["nombreEmplacements", "Nombre d'emplacements"],
  ["emplacements", "Emplacement(s) souhaité(s)"],
  ["details", "Détails complémentaires"],
];
const SIMPLE_FIELDS: [string, string][] = [...COMMON_FIELDS, ["projet", "Votre projet"]];

function json(body: object, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });
}

function escapeHtml(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

async function toBase64(file: File) {
  const bytes = new Uint8Array(await file.arrayBuffer());
  let binary = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

async function sendWithResend(env: Env, payload: object) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`Resend ${res.status} : ${await res.text()}`);
}

export async function onRequestPost({ request, env }: { request: Request; env: Env }) {
  let data: FormData;
  try {
    data = await request.formData();
  } catch {
    return json({ ok: false, error: "Formulaire illisible." }, 400);
  }

  // Anti-spam : champ invisible rempli uniquement par les robots → on fait semblant que tout va bien
  if (String(data.get("website") ?? "").trim()) return json({ ok: true });

  const get = (key: string) => String(data.get(key) ?? "").trim();
  const serviceId = get("service");
  const serviceLabel = SERVICES[serviceId];
  if (!serviceLabel) return json({ ok: false, error: "Type de projet inconnu." }, 400);

  // Champs obligatoires (mêmes règles que dans le formulaire)
  const required = serviceId === "textile" ? ["nom", "email", "quantite", "typePersonnalisation"] : ["nom", "email", "projet"];
  if (required.some((k) => !get(k))) return json({ ok: false, error: "Merci de remplir les champs obligatoires." }, 400);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(get("email"))) return json({ ok: false, error: "Adresse email invalide." }, 400);

  // Fichiers (facultatifs) : mêmes limites que dans le formulaire
  const files = data.getAll("fichiers").filter((f): f is File => f instanceof File && f.size > 0);
  let total = 0;
  for (const file of files) {
    const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
    if (!ACCEPTED_EXTENSIONS.includes(ext)) return json({ ok: false, error: `${file.name} : format non accepté.` }, 400);
    if (file.size > MAX_FILE_SIZE) return json({ ok: false, error: `${file.name} : dépasse 20 Mo.` }, 400);
    total += file.size;
  }
  if (total > MAX_TOTAL_SIZE) return json({ ok: false, error: "Les fichiers dépassent 25 Mo au total." }, 400);

  // Contenu du mail
  const fields = (serviceId === "textile" ? TEXTILE_FIELDS : SIMPLE_FIELDS).map(([key, label]) => [label, get(key)]);
  const fileNames = files.map((f) => f.name);

  const text =
    `Nouvelle demande : ${serviceLabel}\n\n` +
    fields.map(([label, value]) => `${label} : ${value || "—"}`).join("\n") +
    (fileNames.length ? `\n\nFichiers joints : ${fileNames.join(", ")}` : "");

  const rows = fields
    .map(
      ([label, value]) =>
        `<tr><td style="padding:6px 16px 6px 0;color:#c1a156;vertical-align:top;white-space:nowrap">${escapeHtml(label)}</td>` +
        `<td style="padding:6px 0;color:#115462;white-space:pre-wrap">${escapeHtml(value || "—")}</td></tr>`,
    )
    .join("");
  const html =
    `<div style="font-family:Arial,sans-serif;font-size:14px">` +
    `<h2 style="color:#115462;margin:0 0 16px">Nouvelle demande : ${escapeHtml(serviceLabel)}</h2>` +
    `<table style="border-collapse:collapse">${rows}</table>` +
    (fileNames.length ? `<p style="color:#115462;margin-top:16px">Fichiers joints : ${fileNames.map(escapeHtml).join(", ")}</p>` : "") +
    `</div>`;

  const from = env.MAIL_FROM || DEFAULT_FROM;

  try {
    await sendWithResend(env, {
      from,
      to: [env.MAIL_TO],
      reply_to: get("email"), // "Répondre" dans la boîte de l'agence répond directement au visiteur
      subject: `Demande de devis, ${serviceLabel} : ${get("nom")}`,
      text,
      html,
      attachments: await Promise.all(files.map(async (f) => ({ filename: f.name, content: await toBase64(f) }))),
    });
  } catch (err) {
    console.error(err);
    return json({ ok: false, error: "L'envoi a échoué." }, 502);
  }

  // Récapitulatif au visiteur (uniquement si un domaine est vérifié dans Resend)
  if (env.SEND_RECAP === "true") {
    try {
      await sendWithResend(env, {
        from,
        to: [get("email")],
        reply_to: env.MAIL_TO,
        subject: `Votre demande a bien été reçue, Rise up Communication`,
        text: `Bonjour,\n\nNous avons bien reçu votre demande et reviendrons vers vous sous 24 à 48 h.\n\nRécapitulatif :\n\n${text}\n\nRise up Communication`,
        html:
          `<div style="font-family:Arial,sans-serif;font-size:14px;color:#115462">` +
          `<p>Bonjour,</p><p>Nous avons bien reçu votre demande et reviendrons vers vous sous 24 à 48 h.</p>` +
          `<p style="margin-top:24px">Récapitulatif :</p>${html}<p style="margin-top:24px">Rise up Communication</p></div>`,
      });
    } catch (err) {
      // La demande est déjà partie chez l'agence : on ne fait pas échouer le formulaire pour le récap
      console.error(err);
    }
  }

  return json({ ok: true });
}
