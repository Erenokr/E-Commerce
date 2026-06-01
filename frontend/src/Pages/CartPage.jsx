import React from 'react'
import Header from '../components/layouts/Header/Header'
import Policy from '../components/layouts/Policy/Policy'
import Footer from '../components/layouts/Footer/Footer'
import Cart from '../components/Cart/Cart'
export const CartPage = () => {
  return (
    <React.Fragment>
        <Header />
        <Cart />        
        <Footer />
        <Policy />
    </React.Fragment>
  )
}
export default CartPage