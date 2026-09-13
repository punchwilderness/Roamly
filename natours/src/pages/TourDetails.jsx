import { useParams } from 'react-router-dom';
import useTour from '../hooks/useTour';

import Hero from '../Components/tours/Hero';
import TourOverview from '../Components/tours/TourOverview';
import TourDescription from '../Components/tours/TourDescription';
import TourGallery from '../Components/tours/TourGallery';
import TourLocations from '../Components/tours/TourLocations';
import TourBooking from '../Components/tours/TourBooking';
import TourReviews from '../Components/tours/TourReviews';
import FloatingBookButton from '../Components/ui/FloatingBookButton';

function TourDetails() {
  const { slug } = useParams();

  const { data, isLoading, error } = useTour(slug);

  if (isLoading) return <h1>Loading...</h1>;

  if (error) return <h1>Something went wrong</h1>;

  const tour = data.data.tour;

  return (
    <>
      <Hero
        image={`https://roamly-backend-brown.vercel.app/img/tours/${tour.imageCover}`}
        tag={`${tour.difficulty} Adventure`}
        title={tour.name}
        description={tour.summary}
      >
        <div>
          {tour.duration} days • {tour.maxGroupSize} people
        </div>
      </Hero>
      <TourOverview tour={tour} />
      <TourDescription tour={tour} />
      <TourGallery tour={tour} />
      <TourLocations tour={tour} />
      <TourReviews tour={tour} />
      <TourBooking tour={tour} />
      <FloatingBookButton tour={tour} />
    </>
  );
}

export default TourDetails;
