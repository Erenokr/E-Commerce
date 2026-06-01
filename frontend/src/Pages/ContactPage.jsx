import React from 'react'
import Header from '../components/layouts/Header/Header'
import Footer from '../components/layouts/Footer/Footer'
import Policy from '../components/layouts/Policy/Policy'
import Contact from '../components/Contacts/Contact'

export const ContactPage = () => {
  return (
    <React.Fragment>
        <Header />
        <Contact />
        <Footer />
        <Policy />
    </React.Fragment>
  )
}
export default ContactPage