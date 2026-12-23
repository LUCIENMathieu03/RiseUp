import { useEffect, useRef } from "react";
import "./Welcome.scss";

export default function Welcome() {
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const subtitleRef = useRef<HTMLParagraphElement | null>(null);
  const textRef = useRef<HTMLParagraphElement | null>(null);

  useEffect(() => {
    let ticking = false;

    const updateScroll = () => {
      const scrollY = window.scrollY;
      const subtitleOpacity = Math.max(0, 1 - scrollY / 350);
      const textOpacity = Math.max(0, 1 - scrollY / 280);

      if (titleRef.current) {
        titleRef.current.style.transform = `translateY(${scrollY * 0.4}px)`;
      }
      if (subtitleRef.current) {
        subtitleRef.current.style.transform = `translateY(${scrollY * 0.18}px)`;
      }
      if (textRef.current) {
        textRef.current.style.transform = `translateY(${scrollY * 0.1}px)`;
      }

      if (subtitleRef.current) {
        subtitleRef.current.style.opacity = String(subtitleOpacity);
      }
      if (textRef.current) {
        textRef.current.style.opacity = String(textOpacity);
      }

      ticking = false;
    };

    const requestTick = () => {
      if (!ticking) {
        requestAnimationFrame(updateScroll);
        ticking = true;
      }
    };

    window.addEventListener("scroll", requestTick, { passive: true });

    return () => window.removeEventListener("scroll", requestTick);
  }, []);

  return (
    <section className="hero">
      <div className="hero__inner">
        <div className="hero__content">
          <p className="hero__label">Agence de communication</p>
          <h1 className="hero__title" ref={titleRef}>
            <span className="hero__title-line1">Rise up</span>
            <span className="hero__title-line2">Communication</span>
          </h1>
          <p className="hero__subtitle" ref={subtitleRef}>
            Make your own world.
          </p>
          <p className="hero__text" ref={textRef}>
            Clarté, cohérence, fiabilité,<br></br> Nous accompagnons vos projets dans toutes leurs dimensions, avec
            méthode et exigence.
          </p>
        </div>
        <div className="hero__visual">
          <img className="logoRiseUp" src="/logo-riseup.svg" alt="Logo Rise up Communication" />
        </div>
      </div>
    </section>
  );
}
