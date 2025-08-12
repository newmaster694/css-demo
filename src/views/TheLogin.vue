<template>
	<div class="login">
		<div class="shell">
			<!--标题-->
			<h2 class="title">Login</h2>

			<!--表单-->
			<input type="text" id="username" placeholder="请输入用户名">
			<input type="password" id="password" placeholder="请输入密码">
			<input type="submit" value="登录" id="loginBtn">

			<!--页脚-->
			<div class="footer">
				<div class="remember">
					<input type="checkbox" id="rememberMe"><label for="rememberMe">记住我</label>
				</div>
				<div id="register" ><router-link to="/register">没有账号？点击注册</router-link></div>
			</div>
		</div>
	</div>
</template>

<script lang="js">
import {defineComponent} from 'vue'

export default defineComponent({
	name: "TheLoginPage",
})
</script>

<style scoped lang="less">
.login {
	display: flex;
	justify-content: center;
	align-items: center;
	height: 100vh;

	background-image: url(@/assets/black-background-01.jpg);
	background-size: cover;

	.shell {
		width: 350px;
		padding: 40px;
		display: flex;
		align-items: center;
		flex-direction: column;/*将子元素按垂直方向从上往下排列*/
		background-color: #ffffff49;
		border-radius: 50px;
		box-shadow: 0 0 30px rgba(255, 255, 255, 0.5) inset;/*内阴影效果*/

		.title {
			font-size: 80px;
			margin-bottom: 30px;
			color: #fff;
			text-shadow: 0 0 10px #ff9dff80;/*给文字蒙一层粉色的外阴影*/
		}

		/*这个CSS选择器可以学习一下*/
		input[type="text"], input[type="password"] {
			width: 100%;
			height: 50px;
			margin: 10px 0;
			color: rgb(0, 0, 0);
			border: 5px solid transparent;/*transparent代表这个边框完全透明*/
			background: rgba(255, 255, 255, .5);/*.5表示50%不透明度*/
			border-radius: 100px;
			padding: 5px 25px 5px 20px;
			transition: 0.3s;

			font-size: 18px;
			outline: none;/*取消元素获得焦点时显示的轮廓边框*/
		}

		/*当鼠标移到输入框上之后，将输入框变透明（0.3秒的动画过渡）同时显现输入边框白色、5px*/
		input[type="text"]:hover, input[type="password"]:hover {
			background: rgba(255, 255, 255, 0);
			border: 5px solid #ffffff;
		}

		input[type="submit"] {
			width: 100%;
			height: 50px;
			padding: 10px;
			margin: 15px 0;
			border-radius: 100px;
			border: none;
			background-color: #007bff;
			color: #ffffff;
			cursor: pointer;/*设置光标指针为手指状*/

			font-size: 20px;
			letter-spacing: 3px;/*设置文本字间距为3px*/
		}

		input::placeholder {
			color: #92a7eb;
		}

		.footer {
			display: flex;
			justify-content: space-between;
			align-items: center;
			width: 100%;
			margin-top: 20px;
		}

		.remember {
			opacity: 1;/*设置元素的不透明度为1（即完全不透明）*/
			display: flex;
			justify-content: center;
			align-items: center;
			font-size: 18px;
			color: #7597ff;
		}

		input[type="checkbox"] {
			display: block;
			width: 25px;
			height: 25px;
			margin-right: 10px;
			background-color: #007bff;
		}

		#register a {
			border: none;
			background-color: #ffffff00;
			color: #7597ff;
			font-size: 18px;
		}
	}
}
</style>
