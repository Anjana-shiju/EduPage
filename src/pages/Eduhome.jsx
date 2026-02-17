import React from 'react';

import Header from '../components/Header';
import Hero from '../components/Hero';
import Courses from '../components/Course';
import PopularCourses from '../components/PopularCourses';
import StatisticsSection from '../components/Statistics';
import FeaturesSection from '../components/Feature';
import WhyChooseSection from '../components/Feature';
import SuccessStories from '../components/Testimonial';
import AppDownloadSection from '../components/Appdownload';
import AppSection from '../components/Appdownload';
import Footer from '../components/Footer';

const Eduhome = () => {
  return (
    <div > 
      
     
      <Header />
      <Hero/>
      <Courses/>
      <PopularCourses/>
      <StatisticsSection/>
      <WhyChooseSection/>
      <SuccessStories/>
      <AppSection/>
      <Footer/>
      
     
      
        
      
    </div>
  );
};

export default Eduhome;