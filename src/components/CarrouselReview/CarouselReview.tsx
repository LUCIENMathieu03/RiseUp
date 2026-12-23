import ReviewCard from "../ReviewCard/ReviewCard";
import "./CarouselReview.scss";

const reviews = [
  {
    stars: 5,
    text: "Communication claire, délais respectés et résultat à la hauteur de nos attentes.",
    name: "Thomas Bernard",
  },
  {
    stars: 4,
    text: "Super accompagnement sur notre stratégie réseaux sociaux. Équipe à l'écoute.",
    name: "Camille Leroy",
  },
  {
    stars: 5,
    text: "Sérigraphie de qualité, couleurs fidèles et livraison rapide. Très satisfait !",
    name: "Marc Petit",
  },
  {
    stars: 5,
    text: "Équipe réactive et professionnelle. Un vrai plaisir de travailler avec Rise up Communication !",
    name: "Jean Dupont",
  },
  {
    stars: 4,
    text: "Très bonne qualité de broderie, rendu impeccable sur les vêtements. Je recommande.",
    name: "Sophie Martin",
  },
];

const infiniteReviews = [...reviews, ...reviews, ...reviews];

interface CarouselReviewProps {
  showStars?: boolean;
  showBand?: boolean;
}

export default function CarouselReview({ showStars = true, showBand = false }: CarouselReviewProps) {
  return (
    <section className={`carousel-review${showBand ? " carousel-review--band" : ""}`}>
      <div className="carousel-review__header">
        <p className="carousel-review__label">Avis clients</p>
        <h2 className="carousel-review__title">Ce qu'ils disent de nous</h2>
      </div>

      <div className="carousel-review__wrapper">
        <div className="carousel-review__track">
          {infiniteReviews.map((review, i) => (
            <div className="carousel-review__item" key={i}>
              <ReviewCard stars={review.stars} text={review.text} name={review.name} showStars={showStars} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
