import React from 'react'
import ProductPage from './_components/product'
import Overview from './_components/overview'
import Feedback from './_components/feedback'

const page = () => {
  return (
    <div>
      <ProductPage />
      <Overview />
      <Feedback/>
    </div>
  )
}

export default page