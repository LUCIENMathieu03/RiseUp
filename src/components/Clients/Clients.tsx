import { useEffect, useRef, useState } from "react";
import "./Clients.scss";

type Client = {
  name: string;
  logo: string;
};

const clients: Client[] = [
  { name: "Brigade des Sapeurs-Pompiers de Paris", logo: "/logos/bspp.svg" },
  { name: "Jeff de Bruges", logo: "/logos/jeff-de-bruges.svg" },
  { name: "Smurfit Westrock", logo: "/logos/smurfit-westrock.svg" },
  { name: "Narratiiv", logo: "/logos/narratiiv.svg" },
  { name: "Le Point Rose", logo: "/logos/le-point-rose.svg" },
  { name: "Vitrafix", logo: "/logos/vitrafix.svg" },
  { name: "Cofralock", logo: "/logos/cofraloc.svg" },
  { name: "E.B.A", logo: "/logos/eba.svg" },
  { name: "Acmeb13", logo: "/logos/acmeb13.svg" },
  { name: "DT Construction", logo: "/logos/dt-construction.svg" },
  { name: "G-Auto", logo: "/logos/g-auto.svg" },
  { name: "Heisen Motorsport", logo: "/logos/heisen-motorsport.svg" },
  { name: "Théo Académie Trading", logo: "/logos/theo-academie-trading.svg" },
  { name: "C2D Bâtiment", logo: "/logos/c2d-batiment.jpg" },
  { name: "Académie de Boxe Française Salon de Provence", logo: "/logos/academie-boxe.jpg" },
];

// Triple pour garantir une boucle infinie sans saut visible
const tickerItems = [...clients, ...clients, ...clients];

interface ClientsProps {
  ticker?: boolean;
  showBand?: boolean;
}

export default function Clients({ ticker = false, showBand = false }: ClientsProps) {
  const gridRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (ticker) return;
    const el = gridRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [ticker]);

  return (
    <section className={`clients${showBand ? " clients--band" : ""}`}>
      <div className="clients__inner">
        <p className="clients__label">Ils nous font confiance</p>
      </div>

      {ticker ? (
        <>
          <ul className="sr-only">
            {clients.map((client) => <li key={client.name}>{client.name}</li>)}
          </ul>
          <div className="clients__ticker-wrapper" aria-hidden="true">
            <div className="clients__ticker-track">
              {tickerItems.map((client, i) => (
                <div className="clients__ticker-item" key={i}>
                  <img className="clients__logo" src={client.logo} alt="" loading="lazy" />
                  <span className="clients__ticker-sep">|</span>
                </div>
              ))}
            </div>
          </div>
        </>
      ) : (
        <div className="clients__inner">
          <div className="clients__grid" ref={gridRef}>
            {clients.map((client, i) => (
              <div
                className={`clients__item ${visible ? "clients__item--visible" : ""}`}
                key={i}
                style={{ transitionDelay: `${i * 0.07}s` }}
              >
                <img className="clients__logo" src={client.logo} alt={client.name} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
