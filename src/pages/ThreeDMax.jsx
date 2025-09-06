import React from 'react'
import Hero from '../components/ThreeDMaxComponents/Hero'
import SoftwareScroll from '../components/ThreeDMaxComponents/SoftwareScroll'
import Course from '../components/ThreeDMaxComponents/Course'
import Mentor from '../components/ThreeDMaxComponents/Mentor'
import StudentsSay from '../components/HomeComponents/StudentsSay'
import AffiliateReview from '../components/AffilateComponents/AffiliateReview'
import { pages } from '../constants/pages'
import AboutUs from '../components/HomeComponents/AboutUs'
import FreAQ from '../components/AffilateComponents/FreAQ'
import PassiveIncome from '../components/AffilateComponents/PassiveIncome'



const ThreeDMax = () => {
  return (
    <>
      <Hero />
      <SoftwareScroll />
      <Course />
      <Mentor mentor={pages.ThreeDMax.mentor_section} />
      <StudentsSay students_say={pages.ThreeDMax.students_say_video} />
      <AffiliateReview review={pages.ThreeDMax.course_review} />
      <PassiveIncome p_income={pages.ThreeDMax.passive_income} />
      <AboutUs />
      <FreAQ data={pages.ThreeDMax.FAQ} />
    </>
  )
}

export default ThreeDMax