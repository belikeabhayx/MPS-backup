import React from 'react'
import ProductPage from './_components/product'
import Overview from './_components/overview'
import Feedback from './_components/feedback'
import ContactUs from './_components/contactUs'
import NormalFooter from '@/components/footer/footer'
import SuggestedProduct from './_components/suggestedProduct'
import UpperStrip from '@/components/navbar/upperStrip'
import Navbar from '@/components/navbar/navbar'
import NavMenu from '@/components/navbar/nav-menu'

const page = () => {
  return (
    <div>
      <Navbar />
      <div className='hidden md:block'>
        <NavMenu />
      </div>
      <ProductPage />
      <Overview />
      <SuggestedProduct />
      <Feedback />
      <ContactUs />
      <NormalFooter />
    </div>
  )
}

export default page