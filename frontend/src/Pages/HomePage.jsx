
import React from 'react'
import Header from '../components/layouts/Header/Header'
import Footer from '../components/layouts/Footer/Footer'
import Policy from '../components/layouts/Policy/Policy'
import Slider from '../components/Sliders/Slider'
import Categories from '../components/Categories/Categories'
import Products from '../components/Products/Products'
import Campaigns from '../components/Campaigns/Campaigns'
import Blogs from '../components/Blogs/Blogs'
import Brands from '../components/Brands/Brands'
import CampaingSingle from '../components/CampaignSingle/CampaingSingle'


export const HomePage = () => {
  return (
    <React.Fragment>
    <Header />
    <Slider />
    <Categories />
    <Products />
    <Campaigns />
    <Blogs />
    <Brands />
    <CampaingSingle />
    <Footer />
    <Policy />  
    </React.Fragment>
    )
}

export default HomePage
