import { useEffect, useRef, useState } from "react";
import "./Nous.scss";

export default function Nous() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div id="Nous" ref={ref} className={visible ? "nous--visible" : ""}>
      <div className="nous__inner">
        <div className="nous__image">
          <img src="/images/qui-sommes-nous.png" alt="Qui sommes-nous" />
        </div>
        <div className="nous__content">
          <p className="nous__label">À propos</p>
          <h2 className="nous__title">Qui sommes-nous ?</h2>
          <div className="nous__text">
            <p>
              Rise up Communication est une agence de communication née d'une volonté simple : ramener de la clarté dans
              un univers devenu trop complexe et fragmenté. Nous croyons qu'une communication efficace doit être
              comprise avant d'être visible, et pensée pour durer.
            </p>
            <p>
              Chaque projet est abordé dans sa globalité, avec une méthode structurée, un interlocuteur unique et des
              échanges rapides, afin de garantir des décisions claires, des délais maîtrisés et des solutions adaptées.
              La clarté, la cohérence et la fiabilité guident chacune de nos actions.
            </p>
            <p>
              Nous accompagnons la communication dans toutes ses dimensions, de la réflexion stratégique aux supports
              concrets, incluant la personnalisation sur tous types de textiles et la communication print, en
              collaboration avec des partenaires de confiance reconnus pour la qualité de leur savoir-faire.
              <br />
              <br />
              <span>Make your own world.</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
