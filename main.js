const { createApp, ref } = Vue;

const app = createApp({
    setup() {
        // 购物车数组（存储商品ID）
        const cart = ref([]);
        // 会员状态（控制运费）
        const premium = ref(true);

        // 加入购物车
        function updateCart(productId) {
            cart.value.push(productId);
        }

        // 从购物车移除（使用splice）
        function removeFromCart(productId) {
            const index = cart.value.findIndex(id => id === productId);
            if (index !== -1) {
                cart.value.splice(index, 1);
            }
        }

        return {
            cart,
            premium,
            updateCart,
            removeFromCart
        };
    }
});

// 注册全局组件
app.component('product-display', window.productDisplay);
app.component('product-details', window.productDetails);
app.component('review-form', window.reviewForm);
app.component('review-list', window.reviewList);

// 挂载应用
app.mount('#app');