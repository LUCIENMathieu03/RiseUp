import { useRef, useState } from "react";
import type { DragEvent } from "react";

const ACCEPTED_EXTENSIONS = ["ai", "eps", "pdf", "svg", "png", "jpg", "jpeg"];
const MAX_FILE_SIZE_MB = 20;
// Limite totale : Resend accepte 40 Mo par mail une fois les fichiers encodés (+33 %), soit ~30 Mo réels.
// On garde 25 Mo pour laisser de la marge (texte du mail, arrondis).
const MAX_TOTAL_SIZE_MB = 25;
const MB = 1024 * 1024;

type Props = {
  id: string;
  label: string;
  files: File[];
  onChange: (files: File[]) => void;
  /** Affiche la phrase "Vous n'avez pas encore de logo ?…" sous la zone */
  showLogoNote?: boolean;
};

function formatSize(bytes: number) {
  return bytes < 1024 * 1024 ? `${Math.round(bytes / 1024)} Ko` : `${(bytes / 1024 / 1024).toFixed(1)} Mo`;
}

/* Zone de dépôt de fichiers (facultative) : glisser-déposer ou clic pour parcourir */
export default function FileDrop({ id, label, files, onChange, showLogoNote = true }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);

  function addFiles(list: FileList | null) {
    if (!list) return;
    const accepted: File[] = [];
    const refused: string[] = [];
    let total = files.reduce((sum, f) => sum + f.size, 0);

    Array.from(list).forEach((file) => {
      const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
      if (!ACCEPTED_EXTENSIONS.includes(ext)) {
        refused.push(`${file.name} : format non accepté`);
      } else if (file.size > MAX_FILE_SIZE_MB * MB) {
        refused.push(`${file.name} : dépasse ${MAX_FILE_SIZE_MB} Mo`);
      } else if (files.some((f) => f.name === file.name && f.size === file.size)) {
        // déjà ajouté
      } else if (total + file.size > MAX_TOTAL_SIZE_MB * MB) {
        refused.push(`${file.name} : la limite totale de ${MAX_TOTAL_SIZE_MB} Mo serait dépassée`);
      } else {
        accepted.push(file);
        total += file.size;
      }
    });

    setErrors(refused);
    if (accepted.length) onChange([...files, ...accepted]);
    if (inputRef.current) inputRef.current.value = "";
  }

  function handleDrop(e: DragEvent<HTMLLabelElement>) {
    e.preventDefault();
    setDragOver(false);
    addFiles(e.dataTransfer.files);
  }

  return (
    <div className="vp-files">
      <p className="vp-files__label">{label}</p>

      <input
        ref={inputRef}
        id={id}
        type="file"
        multiple
        accept={ACCEPTED_EXTENSIONS.map((e) => `.${e}`).join(",")}
        className="vp-files__input sr-only"
        onChange={(e) => addFiles(e.target.files)}
      />
      <label
        htmlFor={id}
        className={`vp-files__zone ${dragOver ? "vp-files__zone--over" : ""}`}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
      >
        <svg className="vp-files__icon" width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 19V5M5 12l7-7 7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="vp-files__text">
          <strong>Déposez vos fichiers ici</strong> ou cliquez pour parcourir
        </span>
        <span className="vp-files__hint">
          Formats acceptés : AI, EPS, PDF, SVG, PNG, JPG · Taille max : {MAX_FILE_SIZE_MB} Mo par fichier, {MAX_TOTAL_SIZE_MB} Mo au total
        </span>
      </label>

      {errors.length > 0 && (
        <ul className="vp-files__errors" role="alert">
          {errors.map((err) => (
            <li key={err}>{err}</li>
          ))}
        </ul>
      )}

      {files.length > 0 && (
        <ul className="vp-files__list">
          {files.map((file, i) => (
            <li key={`${file.name}-${file.size}`} className="vp-files__item">
              <span className="vp-files__name">{file.name}</span>
              <span className="vp-files__size">{formatSize(file.size)}</span>
              <button
                type="button"
                className="vp-files__remove"
                aria-label={`Retirer ${file.name}`}
                onClick={() => onChange(files.filter((_, j) => j !== i))}
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}

      {showLogoNote && (
        <p className="vp-files__note">
          Vous n'avez pas encore de logo ? Notre équipe graphique peut également vous accompagner dans sa création.
        </p>
      )}
    </div>
  );
}
