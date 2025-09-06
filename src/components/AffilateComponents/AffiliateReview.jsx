import React from 'react'
import Marquee from 'react-fast-marquee'
import { pages } from '../../constants/pages'
import Review from './Review'

const AffiliateReview = ({review}) => {
  return (

    <div className='my-14'>
      <Marquee speed={"50"} pauseOnHover>
        {
          review.map((data, i) => (
            <Review data={data} key={i}/>
          ))
        }
      </Marquee>
    </div>
  )
}

export default AffiliateReview