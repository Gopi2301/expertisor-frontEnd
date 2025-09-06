import React from 'react'
import FeelingStuck from '../components/AmazonComponents/FeelingStuck'
import Works from '../components/AffilateComponents/Works'
import { pages } from '../constants/pages'
import Mentor from '../components/ThreeDMaxComponents/Mentor'
import StudentsSay from '../components/HomeComponents/StudentsSay'
import AffiliateReview from '../components/AffilateComponents/AffiliateReview'
import AboutUs from '../components/HomeComponents/AboutUs'
import FreAQ from '../components/AffilateComponents/FreAQ'
import PassiveIncome from '../components/AffilateComponents/PassiveIncome'
import CoursePreview from '../components/CoursePreview'

const AmazonCourse = () => {
  return (
    <div>
      <FeelingStuck />
      <Works works={pages.Amazon_page.works} />
      <Mentor mentor={pages.Amazon_page.mentor_section} />
      <StudentsSay students_say={pages.Amazon_page.students_say_video} />
      <AffiliateReview review={pages.Amazon_page.course_review} />
      <PassiveIncome p_income={pages.Amazon_page.passive_income} />
      <AboutUs />
      <FreAQ data={pages.Amazon_page.FAQ} />
      <CoursePreview lessons_data={pages.Amazon_page.lessons_comp}/>

    </div>
  )
}

export default AmazonCourse