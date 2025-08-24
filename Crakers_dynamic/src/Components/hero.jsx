import React, { Suspense, lazy } from 'react';
import Fireworks from '../Components/fireworks';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

// Lazy load components
const Home = lazy(() => import('../Components/home'));
const Slide = lazy(() => import('../Components/slide'));
const About = lazy(() => import('../Components/about'));
const Categories = lazy(() => import('../Components/categories'));
const Brand = lazy(() => import('../Components/brand'));
const Banner = lazy(() => import('../Components/banner'));
const Howtoorder = lazy(() => import('../Components/howtoorder'));
const FloatingButtons = lazy(() => import('../Components/floatingbutton'));
const Grid = lazy(() => import('../Components/grid'));

// Skeleton fallback
const SkeletonLoader = () => (
  <div className="space-y-6 p-4">
    <Skeleton height={300} />
    <Skeleton height={200} />
    <Skeleton height={250} />
    <Skeleton height={180} />
    <Skeleton height={200} />
    <Skeleton height={250} />
    <Skeleton height={200} />
  </div>
);

const Hero = () => {
  return (
    <div className="relative">
      {/* <Fireworks /> */}
      <Suspense fallback={<SkeletonLoader />}>
        <Home />
        <Slide />
        <About />
        <Categories />
        <Brand />
        <Banner />
        <Howtoorder />
        <FloatingButtons />
        <Grid />
      </Suspense>
    </div>
  );
};

export default Hero;
