import { Link } from "react-router-dom";
import "./CTA.scss";

interface CTAProps {
  label?: string;
  subject?: string;
  domain?: string;
  to?: string;
}

const DEFAULT_SUBJECT = "Demande de rendez-vous";
const DEFAULT_DOMAIN = "remplacer par le domaine métier souhaité";

export default function CTA({
  label = "Prenons rendez-vous",
  subject = DEFAULT_SUBJECT,
  domain = DEFAULT_DOMAIN,
  to,
}: CTAProps) {
  if (to) {
    return (
      <Link className="cta" to={to}>
        {label}
      </Link>
    );
  }

  const encodedSubject = encodeURIComponent(subject);
  const body = `Bonjour,\n\nJe souhaiterai en savoir plus sur ${domain}.\n\nMon projet est le suivant :\n[Bien détailler le projet attendu, nombre d'éléments...]\n\nCordialement,`;
  const href = `mailto:AGENCERISEUPCOM@GMAIL.COM?subject=${encodedSubject}&body=${encodeURIComponent(body)}`;

  return (
    <a className="cta" href={href}>
      {label}
    </a>
  );
}
