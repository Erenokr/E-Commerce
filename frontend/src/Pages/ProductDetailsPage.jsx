import React from 'react'

import Header from "../components/layouts/Header/Header"

import CampaingSingle from "../components/CampaignSingle/CampaingSingle"
import Footer from "../components/layouts/Footer/Footer"
import Policy from "../components/layouts/Policy/Policy"
import ProductDetails from '../components/ProductDetails/ProductDetail.jsx'

export const ShopPage = () => {
  return (
    <React.Fragment>
        <Header />
        <ProductDetails />
        <CampaingSingle />
        
         <Footer />
    <Policy />      
    </React.Fragment>
  )
}
export default ShopPage