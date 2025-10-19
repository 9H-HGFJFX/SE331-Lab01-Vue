(() => {
    const { ref, computed } = Vue;

    window.productDisplay = {
        props: {
            premium: Boolean,
            cart: { type: Array, default: () => [] }
        },
        emits: ['add-to-cart', 'remove-from-cart'],
        template: /*html*/ `
            <div class="product-display">
                <!-- 商品图片 -->
                <div class="product-container">
                    <div class="product-image">
                        <img :src="image" :class="{ 'out-of-stock-image': !inStock }">
                    </div>
                </div>

                <!-- 商品信息 -->
                <div class="product-info">
                    <h1>{{ title }}</h1>
                    <p v-if="inStock > 10">In Stock</p>
                    <p v-else-if="inStock <= 10 && inStock > 0">Almost out of Stock</p>
                    <p v-else>Out of Stock</p>
                    <p>Shipping: {{ shipping }}</p>

                    <!-- 商品详情 -->
                    <product-details :details="details"></product-details>

                    <!-- 颜色选项 -->
                    <div 
                        v-for="(variant, index) in variants" 
                        :key="variant.id" 
                        @mouseover="updateVariant(index)"
                        class="color-circle"
                        :style="{ backgroundColor: variant.color }"
                    ></div>

                    <!-- 购物车按钮组 -->
                    <div class="cart-buttons">
                        <button 
                            class="button" 
                            :disabled="!inStock"
                            :class="{ disabledButton: !inStock }"
                            @click="addToCart"
                        >
                            Add To Cart
                        </button>
                        <button 
                            class="button" 
                            :disabled="!isInCart"
                            :class="{ disabledButton: !isInCart }"
                            @click="removeFromCart"
                        >
                            Remove From Cart
                        </button>
                        <button 
                            class="button" @click="toggleStockStatus">
                            {{ inStock ? 'Set Out of Stock' : 'Set In Stock' }}
                        </button>
                    </div>

                    <!-- 评价列表（有评价时显示） -->
                    <review-list v-if="reviews.length" :reviews="reviews"></review-list>
                    
                    <!-- 评价表单 -->
                    <review-form @review-submitted="addReview"></review-form>
                </div>
            </div>
        `,
        setup(props, { emit }) {
            // 商品基础数据
            const product = ref('Boots');
            const brand = ref('SE 331');
            const details = ref([
                '50% cotton',
                '30% wool',
                '20% polyester'
            ]);
            const variants = ref([
                { id: 2234, color: 'green', image: './assets/images/socks_green.jpg', quantity: 50 },
                { id: 2235, color: 'blue', image: './assets/images/socks_blue.jpg', quantity: 3 }
            ]);
            const selectedVariant = ref(0);
            // 存储评价列表
            const reviews = ref([]);

            // 计算属性
            const image = computed(() => variants.value[selectedVariant.value].image);
            const inStock = computed(() => variants.value[selectedVariant.value].quantity);
            const currentProductId = computed(() => variants.value[selectedVariant.value].id);
            const title = computed(() => `${brand.value} ${product.value}`);
            const shipping = computed(() => props.premium ? 'Free' : 30);
            const isInCart = computed(() => props.cart.includes(currentProductId.value));

            // 方法：切换商品变体
            function updateVariant(index) {
                selectedVariant.value = index;
            }

            // 加入购物车
            function addToCart() {
                emit('add-to-cart', currentProductId.value);
            }
            function toggleStockStatus() {
                const currentVariant = variants.value[selectedVariant.value];
    // 逻辑：如果当前有库存，点击后设为0（缺货）；如果缺货，点击后恢复为10（有货）
                currentVariant.quantity = currentVariant.quantity > 0 ? 0 : 10;
           }

            // 从购物车移除
            function removeFromCart() {
                emit('remove-from-cart', currentProductId.value);
            }

            // 添加评价到列表
            function addReview(review) {
                reviews.value.push(review);
            }

            return {
                title,
                image,
                inStock,
                shipping,
                details,
                variants,
                updateVariant,
                addToCart,
                removeFromCart,
                isInCart,
                reviews,
                addReview
            };
        }
    };
})();