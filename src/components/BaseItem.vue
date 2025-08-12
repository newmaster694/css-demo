<template>
	<li>
		<div class="pic"><img src="@/assets/1.svg" alt=""></div>
		<div class="text">
			<h4>一键发布多端</h4>
			<p>发布视频到抖音短视频、西瓜视频及今日头条</p>
		</div>
	</li>
</template>

<script lang="ts">
import {defineComponent} from 'vue'

export default defineComponent({
	name: "BaseItem"
})
</script>

<style scoped lang="less">
li {
	height: 88px;
	width: 500px;

	display: flex;

	.pic {
		margin-right: 15px;
	}

	h4 {
		line-height: 40px;

		font-size: 20px;
		font-weight: 400;
		color: #333;
	}

	p {
		font-size: 14px;
		color: #666;
	}
}
</style>
