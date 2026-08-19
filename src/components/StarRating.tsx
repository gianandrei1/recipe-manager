interface StarRatingProps {
  rating: number;
  onRatingChange?: (newRating: number) => void;
  readonly?: boolean;
}

export function StarRating({ rating, onRatingChange, readonly = false }: StarRatingProps) {
  return (
    <div className="flex items-center">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => !readonly && onRatingChange && onRatingChange(star)}
          className={`material-symbols-outlined text-[20px] transition-colors ${readonly ? '' : 'cursor-pointer hover:scale-110'} ${
            star <= rating
              ? 'text-primary'
              : 'text-outline-variant'
          }`}
          style={{ fontVariationSettings: star <= rating ? '"FILL" 1' : '"FILL" 0' }}
        >
          star
        </button>
      ))}
    </div>
  );
}
