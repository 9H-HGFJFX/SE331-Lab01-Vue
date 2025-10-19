(() => {
  // 12.1 导入 toRefs（用于解构响应式对象）
  const { reactive, toRefs } = Vue;

  window.reviewForm = {
    template: /*html*/ `
      <form class="review-form" @submit.prevent="onSubmit">
        <h3>Leave a review</h3>
        
        <!-- 12.2 移除 form. 前缀，直接使用解构后的变量 -->
        <label for="name">Name:</label>
        <input id="name" v-model="name"> <!-- 原 form.name → name -->

        <label for="review">Review:</label>
        <textarea id="review" v-model="review"></textarea> <!-- 原 form.review → review -->

        <label for="rating">Rating:</label>
        <select id="rating" v-model.number="rating"> <!-- 原 form.rating → rating -->
          <option>5</option>
          <option>4</option>
          <option>3</option>
          <option>2</option>
          <option>1</option>
        </select>

        <label>Would you recommend this product? </label>
        <div class="recommend-options">
          <label>
            <input type="radio" v-model="recommend" value="Yes"> Yes <!-- 原 form.recommend → recommend -->
          </label>
          <label>
            <input type="radio" v-model="recommend" value="No"> No
          </label>
        </div>

        <input class="button" type="submit" value="Submit">
      </form>
    `,
    setup(props, { emit }) {
      // 响应式表单对象
      const form = reactive({
        name: '',
        review: '',
        rating: null,
        recommend: null
      });

      // 提交处理（仍使用 form. 访问原始对象，确保数据一致性）
      function onSubmit() {
        if (!form.name || !form.review || form.rating === null || !form.recommend) {
          alert('Review is incomplete. Please fill out every field.');
          return;
        }

        emit('review-submitted', { ...form }); // 解构 form 传递数据

        // 重置表单
        form.name = '';
        form.review = '';
        form.rating = null;
        form.recommend = null;
      }

      // 12.1 使用 toRefs 解构 form，返回多个响应式引用
      return {
        ...toRefs(form), // 解构为 name、review、rating、recommend
        onSubmit
      };
    }
  };
})();