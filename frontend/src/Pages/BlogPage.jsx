import React from 'react'
import Header from '../components/layouts/Header/Header'
import Blogs from '../components/Blogs/Blogs'
import Policy from '../components/layouts/Policy/Policy'
import Footer from '../components/layouts/Footer/Footer'

const BlogPage = () => {
  return (
    <React.Fragment>
        <Header />
        <Blogs />
        <Policy />
        <Footer />  
    </React.Fragment>
  )
}

export default BlogPage
