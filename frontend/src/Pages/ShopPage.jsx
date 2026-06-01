import React from "react"
import Header from "../components/layouts/Header/Header"
import Categories from "../components/Categories/Categories"
import Products from "../components/Products/Products"
import CampaingSingle from "../components/CampaignSingle/CampaingSingle"
import Footer from "../components/layouts/Footer/Footer"
import Policy from "../components/layouts/Policy/Policy"


export const ShopPage = () => {
  return (
    <React.Fragment>
        <Header />
        <Categories />
        <Products />
        <CampaingSingle />
        <Products />
         <Footer />
    <Policy />      
    </React.Fragment>
  )
}
export default ShopPage