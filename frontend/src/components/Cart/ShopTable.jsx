import "./Cart.css"

export const ShopTable = () => {
  return (
<div className="shop-table-wrapper">
                        <table className="shop-table">
                            <thead>
                                <th className="product-thumbnail">&nbsp;</th>
                                <th className="product-thumbnail">&nbsp;</th>
                                <th className="product-name">Product</th>
                                <th className="product-price">Price</th>
                                <th className="product-quantity">Quantity</th>
                                <th className="product-subtotal">Subtotal</th>
                            </thead>
                            <tbody className="cart-wrapper"> </tbody>
                        </table>
                        <div className="actions-wrapper">
                            <div className="coupon">
                                <input type="text" className="input-text" placeholder="Coupon code"/>
                                <button className="btn">Apply Coupon</button>
                            </div>
                            <div className="update-cart">
                                <button className="btn">Update Cart</button>
                            </div>
                        </div>
                    </div>
  )
}
export default ShopTable