import React from 'react'
import ProductPage from './_components/product'
import Overview from './_components/overview'
import Feedback from './_components/feedback'
import ContactUs from './_components/contactUs'
import NormalFooter from '@/components/footer/footer'

const page = () => {
  return (
    <div>
      <ProductPage />
      <Overview />
      <Feedback />
      <ContactUs />
      <NormalFooter />
    </div>
  )
}

export default page