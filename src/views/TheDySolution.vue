<template>
	<div class="box">
		<ul>
			<BaseItem></BaseItem>
			<BaseItem></BaseItem>
			<BaseItem></BaseItem>
			<BaseItem></BaseItem>
		</ul>
	</div>
</template>

<script lang="ts">
import {defineComponent} from 'vue'
import BaseItem from "@/components/BaseItem.vue";

export default defineComponent({
	name: "TheDySolutionPage",
	components: {BaseItem}
})
</script>

<style scoped lang="less">
.box {
	margin: 50px auto;/*上下50px，左右版心居中*/
	width: 1200px;
	height: 418px;
	border: 1px solid #ddd;
	border-radius: 10px;

	ul {
		height: 418px;/*高度跟父级一样大*/
		padding: 90px 40px 90px 60px;

		display: flex;
		justify-content: space-between;
		flex-wrap: wrap;//自动换行，不设置这个的话盒子会被自动挤压大小
		align-content: space-between;//把li标签控制在最上以及最下一行
	}
}
</style>
