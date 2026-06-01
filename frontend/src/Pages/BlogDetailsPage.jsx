import React from 'react'
import Header from '../components/layouts/Header/Header'
import BlogDetails from '../components/BlogDetails/BlogDetails'
import Policy from '../components/layouts/Policy/Policy'
import Footer from '../components/layouts/Footer/Footer'

export const BlogDetailsPage = () => {
  return (
    <React.Fragment>
        <Header />
        <BlogDetails />        
        <Footer />
        <Policy />
    </React.Fragment>
  )
}

export default BlogDetailsPage