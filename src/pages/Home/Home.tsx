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

      <section className="services">
        <div className="services__header">
          <p className="services__label">Ce que nous proposons</p>
          <h2 className="services__title">Nos expertises</h2>
          <span className="services__underline" aria-hidden="true" />
        </div>
        <ServiceCard
          title="Supports de communication"
          description="Rise up Communication conçoit vos supports imprimés sur mesure, pensés pour votre marque. Du flyer à la bâche, chaque création porte votre image avec précision."
          reverse={false}
          image="/images/support de communication.jpg"
          href="/support-communication"
          trueColors
        />
        <ServiceCard
          title="Personnalisation textile"
          description="La personnalisation textile, c’est l’un des moyens les plus directs d’inscrire votre identité sur ce que vous portez. Rise up Communication propose trois techniques complémentaires, broderie, sérigraphie et DTF, pour répondre à chaque projet, chaque support et chaque exigence. Nous vous accompagnons du conseil à la réalisation, avec rigueur et précision."
          reverse={true}
          image="/images/personalisation textile.jpg"
          href="/broderie"
          trueColors
        />
        <ServiceCard
          title="Community management"
          description="Être présent sur les réseaux sociaux ne suffit plus. Chez Rise up Communication, nous faisons du community management un prolongement stratégique de votre image de marque. Chaque publication, chaque mot, chaque rythme de diffusion doit faire sens. Nous construisons une cohérence."
          reverse={false}
          image="/images/community management.jpg"
          href="/community-management"
          trueColors
        />
        <ServiceCard
          title="Identité visuelle"
          description="L'identité visuelle est l’un des fondements visibles de toute stratégie de communication cohérente. Chez Rise up Communication, chaque visuel est conçu comme un prolongement direct de votre message, pensé pour structurer, incarner et amplifier ce que vous avez à dire."
          reverse={true}
          image="/images/identité visuelle.jpg"
          href="/identite-visuelle"
          trueColors
        />
        <ServiceCard
          title="Consulting"
          description="Rise up Communication vous accompagne à chaque étape, de la définition de votre stratégie jusqu'à sa mise en œuvre, pour une communication qui vous ressemble, qui parle à vos cibles et qui s'inscrit dans la durée."
          reverse={false}
          image="/images/consulting.jpg"
          href="/consulting"
          trueColors
        />
      </section>

      <Nous />
      <Clients />
      {/* <Clients ticker showBand /> */}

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
