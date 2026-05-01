import Header from "../../layout/Header/Header";
import Footer from "../../layout/Footer/Footer";
import CTA from "../../components/CTA/CTA";
import ServiceCard from "../../components/ServiceCard/ServiceCard";
import Welcome from "../../components/Welcome/Welcome";
import Nous from "../../components/Nous/Nous";
import CarouselReview from "../../components/CarrouselReview/CarouselReview";
import Clients from "../../components/Clients/Clients";
import "./Home.scss";

export default function Home() {
  return (
    <div className="HomePage">
      <Header />
      <Welcome />
      <Clients ticker showBand />
      {/* <Clients ticker showBand /> */}

      <section className="services">
        <div className="services__header">
          <p className="services__label">Ce que nous proposons</p>
          <h2 className="services__title">Nos expertises</h2>
          <span className="services__underline" aria-hidden="true" />
        </div>
        <ServiceCard
          title="Support de communication"
          description="Un support de communication efficace ne se résume pas à son format. Il véhicule une image, prolonge un message, renforce une perception. Chez Rise Up Communication, nous créons des supports imprimés sur mesure, pensés pour refléter l’identité de votre marque avec clarté et cohérence."
          reverse={false}
          image="/images/support de communication.png"
          index={1}
          href="/support-communication"
        />
        <ServiceCard
          title="Personnalisation textile"
          description="La personnalisation textile, c’est l’un des moyens les plus directs d’inscrire votre identité sur ce que vous portez. Rise Up propose trois techniques complémentaires — broderie, sérigraphie et DTF — pour répondre à chaque projet, chaque support et chaque exigence. Nous vous accompagnons du conseil à la réalisation, avec rigueur et précision."
          reverse={true}
          image="/images/persotextile.png"
          index={2}
          href="/broderie"
        />
        <ServiceCard
          title="Community management"
          description="Être présent sur les réseaux sociaux ne suffit plus. Il faut y être juste. Chez Rise Up Communication, nous faisons du community management un prolongement stratégique de votre image de marque. Chaque publication, chaque mot, chaque rythme de diffusion doit faire sens. Nous ne postons pas pour publier. Nous construisons une cohérence."
          reverse={false}
          image="/images/comunitym.jpg"
          index={3}
          href="/community-management"
        />
        <ServiceCard
          title="Identité visuelle"
          description="La création graphique est l’un des fondements visibles de toute stratégie de communication cohérente. Chez Rise Up Communication, chaque visuel est conçu comme un prolongement direct de votre message, pensé pour structurer, incarner et amplifier ce que vous avez à dire. Nous ne faisons pas du design pour décorer, mais pour orienter."
          reverse={true}
          image="/images/Idvisuelle.jpg"
          index={4}
          href="/identite-visuelle"
        />
        <ServiceCard
          title="Consulting"
          description="Une communication forte commence par une intention claire. Chez Rise Up Communication, nous accompagnons les marques et les structures qui souhaitent structurer leur parole, clarifier leur posture, et construire une stratégie cohérente sur le long terme."
          reverse={false}
          image="/images/Consulting.jpg"
          index={5}
          href="/consulting"
        />
      </section>

      <Nous />

      <section className="rdv-cta">
        <p className="rdv-cta__label">Parlons de votre projet</p>
        <h2 className="rdv-cta__title">
          Prêt à élever
          <br />
          votre communication&nbsp;?
        </h2>
        <p className="rdv-cta__text">
          Un échange, une méthode, un résultat. Prenez rendez-vous et construisons ensemble une stratégie à votre image.
        </p>
        <CTA />
      </section>

      <CarouselReview showBand />
      {/* <CarouselReview showBand showStars={false} /> */}
      <Footer />
    </div>
  );
}
