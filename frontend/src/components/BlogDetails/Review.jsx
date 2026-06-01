import "./Review.css"
import ReviewItem from "./ReviewItem"
import ReviewForm from "./ReviewForm"
const Review = () => {
  return (
<div className="tab-panel-reviews">
        <h3>2 reviews for Basic Colored Sweatpants With Elastic Hems</h3>
        <div className="comments">
          <ol className="comment-list">
           <ReviewItem />
           <ReviewItem />
            
          </ol>
        </div>

    <ReviewForm />
        

      </div>
  )
}

export default Review