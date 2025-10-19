import ProductDetails from '../components/ProductDetails.js';

export default {
    components: { ProductDetails },
    data() {
        return {
            // 产品细节数据
            productDetails: [
                '50% 优质棉质 - 柔软透气',
                '30% 羊毛混纺 - 保暖舒适',
                '20% 聚酯纤维 - 增强耐用性',
                '可机洗 - 40℃温水洗涤',
                '适合四季穿着 - 春夏轻薄，秋冬保暖',
                '环保染色工艺 - 通过Oeko-Tex认证',
                '加厚足跟设计 - 增强耐磨性'
            ]
        };
    },
    template: `
        <div class="product-page">
            <h1>高级羊毛袜</h1>
            <p class="subtitle">舒适耐用的高品质袜子</p>
            
            <div class="price-section">
                <span class="price">¥89.00</span>
                <span class="stock">库存：100件</span>
            </div>
            
            <!-- 产品细节组件 -->
            <product-details :details="productDetails"></product-details>
            
            <div class="additional-info">
                <h3>产品特点</h3>
                <ul>
                    <li>人体工学设计 - 完美贴合足部曲线</li>
                    <li>防滑硅胶后跟 - 避免袜子滑落</li>
                    <li>透气网眼结构 - 保持足部干爽</li>
                </ul>
            </div>
        </div>
    `
};