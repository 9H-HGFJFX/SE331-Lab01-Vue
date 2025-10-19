(() => {
    window.reviewList = {
        template: /*html*/ `
            <div class="review-container">
                <h3>Reviews:</h3>
                <ul>
                    <li v-for="(review, index) in reviews" :key="index">
                        {{ review.name }} gave this {{ review.rating }} stars
                        <br/>
                        "{{ review.review }}"
                        <br/>
                        <strong>Recommendation: {{ review.recommend }}</strong> <!-- 展示推荐状态 -->
                    </li>
                </ul>
            </div>
        `,
        props: {
            reviews: {
                type: Array,
                default: () => []
            }
        },
        setup(props) {
            return { reviews: props.reviews };
        }
    };
})();