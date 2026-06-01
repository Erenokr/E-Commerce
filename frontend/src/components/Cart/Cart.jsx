import React from 'react'
import "./Cart.css"
import { ProgressBar } from './ProgressBar' 
import { ShopTable } from './ShopTable'
import { CartTotal } from './CartTotal'

export const Cart = () => {
  return (

    <section className="cart-page">
        <div className="container">
            <div className="cart-page-wrapper">
                <form className="cart-form">
                    <React.Fragment>
                        <ProgressBar />
                        <ShopTable />   
                    </React.Fragment>
                    
                </form>
                                        <CartTotal />   

            </div>
        </div>
    </section>

  )
}

export default Cart