import { useState } from "react";

/*
 * Image fournie par le client, déposée dans public/images/a-fournir/ sous un nom fixe.
 * On essaie chaque extension dans l'ordre ; si aucune n'existe, on affiche le cadre "à insérer".
 * Voir public/images/a-fournir/LISEZ-MOI.txt pour la liste des noms attendus.
 */
const EXTENSIONS = ["jpg", "jpeg", "png", "webp", "JPG", "JPEG", "PNG", "WEBP"];

type Props = {
  /** Nom du fichier sans extension, ex : "serigraphie" */
  nom: string;
  alt: string;
  /** Classe du conteneur quand l'image est trouvée */
  className: string;
  /** Classe du cadre affiché tant que l'image n'est pas fournie */
  placeholderClassName: string;
  placeholderLabel: string;
};

export default function ImageAFournir({ nom, alt, className, placeholderClassName, placeholderLabel }: Props) {
  const [index, setIndex] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const src = index < EXTENSIONS.length ? `/images/a-fournir/${nom}.${EXTENSIONS[index]}` : null;

  if (loaded && src) {
    return (
      <div className={className}>
        <img src={src} alt={alt} />
      </div>
    );
  }

  // Tant que l'image n'est pas trouvée : cadre "à insérer" + recherche invisible du fichier
  return (
    <div className={placeholderClassName}>
      <span>{placeholderLabel}</span>
      {src && (
        <img
          key={src}
          src={src}
          alt=""
          hidden
          onLoad={() => setLoaded(true)}
          onError={() => setIndex((i) => i + 1)}
        />
      )}
    </div>
  );
}
