import "./ReviewCard.scss";

type ReviewCardProps = {
  text: string;
  stars: number;
  name?: string;
  showStars?: boolean;
};

function Stars({ count }: { count: number }) {
  return (
    <div className="review-card__stars">
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className={`review-card__star ${i < count ? "review-card__star--filled" : ""}`}>
          ★
        </span>
      ))}
    </div>
  );
}

export default function ReviewCard({ text, stars, name, showStars = true }: ReviewCardProps) {
  const initial = name ? name.charAt(0).toUpperCase() : "?";

  return (
    <div className="review-card">
      <div className="review-card__top">
        {showStars && <Stars count={stars} />}
        <span className="review-card__quote" aria-hidden="true">"</span>
      </div>
      <p className="review-card__text">"{text}"</p>
      {name && (
        <div className="review-card__author">
          <div className="review-card__avatar">{initial}</div>
          <span className="review-card__name">{name}</span>
        </div>
      )}
    </div>
  );
}
