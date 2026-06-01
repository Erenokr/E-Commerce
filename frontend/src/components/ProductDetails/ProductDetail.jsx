import "./ProductDetail.css"
import Tab from "./Tabs/Tab.jsx"
import TopBar from "./Topbar.jsx"
import ProductThumb from "./ProductThumb.jsx"


const ProductDetail = () => {
  return (
<section className="single-product">
        <div className="container">
            <div className="single-product-wrapper">

            <TopBar />

            <ProductThumb />

                <Tab />

            </div>
        </div>
    </section>
  )
}

export default ProductDetail