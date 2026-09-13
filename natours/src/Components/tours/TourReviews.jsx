import { Star } from 'lucide-react';

function TourReviews({ tour }) {
  return (
    <section className="bg-primary py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Heading */}
        <div className="mb-16 text-center">
          <p className="text-tertiary mb-3 tracking-[0.3em] uppercase">Traveler Reviews</p>

          <h2 className="text-secondary text-4xl font-bold">What People Say</h2>
        </div>

        {/* Reviews */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {tour.reviews.map((review) => (
            <div
              key={review.id}
              className="bg-primary border-secondary/10 rounded-3xl border p-8 shadow-lg transition hover:-translate-y-2"
            >
              {/* User */}
              <div className="mb-6 flex items-center gap-4">
                {/* <img
                  src={`https://roamly-backend-brown.vercel.app/img/users/${review.user.photo}`}
                  alt={review.user.name}
                  className="h-14 w-14 rounded-full object-cover"
                /> */}
                <img
                  src="https://i.pravatar.cc/150"
                  alt={review.user.name}
                  className="h-14 w-14 rounded-full object-cover"
                />

                <div>
                  <h3 className="text-secondary font-bold">{review.user.name}</h3>

                  <div className="flex gap-1">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star
                        key={index}
                        className={`h-4 w-4 ${
                          index < review.rating
                            ? 'fill-tertiary text-tertiary'
                            : 'text-secondary/30'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Text */}
              <p className="text-secondary/70 leading-relaxed">{review.review}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TourReviews;
