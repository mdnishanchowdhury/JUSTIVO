import React from 'react'
import Banner from '../../components/home/banner'
import InfoSection from '../../components/home/InfoSection'
import HistorySection from '../../components/home/HistorySection'
import InternSection from '../../components/home/InternSection'
import TestimonialSection from '../../components/home/TestimonialSection'
import CaseStudySection from '../../components/home/CaseStudySection'
import TeamSection from '../../components/home/TeamSection'
import Accolades from '../../components/home/Accolades'
import ContactSection from '../../components/home/ContactSection'
import RecentNews from '../../components/home/RecentNews'
import LandingPage from '../../components/home/LandingPage'


function Home() {
  return (
    <div>
        <Banner></Banner>
        <InfoSection></InfoSection>
        <HistorySection></HistorySection>
        <InternSection></InternSection>
        <TestimonialSection></TestimonialSection>
        <CaseStudySection></CaseStudySection>
       <TeamSection></TeamSection>
       <Accolades></Accolades>
       <ContactSection></ContactSection>
       <RecentNews></RecentNews>
       <LandingPage></LandingPage>
    </div>
  )
}

export default Home