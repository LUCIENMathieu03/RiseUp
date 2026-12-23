import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "./ServiceCard.scss";

type ServiceCardProps = {
  title: string;
  description: string;
  reverse: boolean;
  image: string;
  href?: string;
  trueColors?: boolean;
};

export default function ServiceCard({ title, description, reverse, image, href, trueColors = false }: ServiceCardProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className={`service-card ${reverse ? "service-card--reverse" : ""} ${visible ? "service-card--visible" : ""} ${trueColors ? "service-card--true-colors" : ""}`}
    >
      <div className="service-card__image">
        <img src={image} alt={title} />
      </div>
      <div className="service-card__content">
        <h2 className="service-card__title">{title}</h2>
        <p className="service-card__text">{description}</p>
        {href ? (
          <Link to={href} className="service-card__button">En savoir plus</Link>
        ) : (
          <button className="service-card__button">En savoir plus</button>
        )}
      </div>
    </section>
  );
}
