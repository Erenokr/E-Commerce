import React from 'react'
import Header from '../components/layouts/Header/Header'
import Policy from '../components/layouts/Policy/Policy'
import Footer from '../components/layouts/Footer/Footer'
import Auth from '../components/Auth/Auth'

export const AuthPage = () => {
  return (
    <React.Fragment>
        <Header />
        <Auth />
        <Policy />
        <Footer />
    </React.Fragment>
  )
}
export default AuthPage