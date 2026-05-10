export function ReviewList({ reviews }) {
  return (
    <div className="space-y-4">
      {reviews.map((review) => (
        <div key={review.name} className="glass-card rounded-[28px] p-5">
          <div className="flex items-center justify-between">
            <p className="font-semibold">{review.name}</p>
            <p className="text-sm text-[var(--muted)]">{review.rating}/5</p>
          </div>
          <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{review.comment}</p>
        </div>
      ))}
    </div>
  );
}
