<template>
	<div class="body">
		<div class="contain">
			<span></span>
			<form id="signin">
				<h2>Login</h2>
				<div class="inputBox">
					<input type="text" placeholder="请输入用户名">
				</div>
				<div class="inputBox">
					<input type="password" placeholder="请输入密码">
				</div>
				<div class="inputBox">
					<a href="#">忘记密码</a>
					<a href="#">点此注册新账号</a>
				</div>
				<div class="inputBox">
					<input type="submit" value="登录">
				</div>
			</form>
		</div>
	</div>
</template>

<script lang="ts">
import {defineComponent} from 'vue'

export default defineComponent({
	name: "TheGlassWindowLogin"
})
</script>

<style scoped lang="less">
@font-face {
	font-family: 'Poppins';
	src: url("@/assets/font/Poppins-Regular.otf");
	font-style: normal;
}

.body {
	font-family: 'Poppins', sans-serif;
	display: flex;
	justify-content: center;
	align-items: center;
	min-height: 100vh;

	.contain {
		position: relative;
		width: 350px;
		height: 340px;
		border-radius: 15px;
		box-shadow: 0 5px 25px rgba(0, 0, 0, 0.25);
		display: flex;
		justify-content: center;
		align-items: center;
		z-index: 1000;
		transition: 0.5s;

		span {
			position: absolute;
			inset: 5px;
			overflow: hidden;
			border-radius: 15px;
		}

		span::before {
			content: '';
			position: absolute;
			inset: 5px;

			background: url("@/assets/black-background-02.png") fixed center;
			filter: blur(10px);
		}

		span::after {
			content: '';
			position: absolute;
			inset: 5px;

			background: url("@/assets/black-background-02.png") fixed center;
			filter: blur(15px);
		}

		form {
			position: absolute;
			left: 0;
			display: flex;
			justify-content: center;
			align-items: center;
			flex-direction: column;

			width: 100%;
			gap: 15px;/*设置元素间距为15px*/
			transition: 0.5s;

			h2 {
				color: #ffffff;
				position: relative;
				font-size: 1.5em;
				letter-spacing: 0.1em;
				text-transform: uppercase;/*将文本转换为大写形式*/
				font-weight: 500;
				margin-bottom: 10px;
			}

			.inputBox {
				position: relative;
				width: 70%;
				display: flex;
				justify-content: space-between;

				input {
					width: 100%;
					outline: none;
					border: 1px solid rgba(255, 255, 255, 0.25);
					background: rgba(0, 0, 0, 0.15);
					padding: 6px 15px;
					border-radius: 4px;

					font-size: 0.85em;
					color: #ffffff;
				}

				input::placeholder {
					color: rgba(255, 255, 255, 0.5);
				}

				input[type='submit'] {
					background: #2196f3;
					font-weight: 500;
					cursor: pointer;
				}

				a {
					color: #ffffff;
					text-decoration: none;
					font-size: 0.85em;
				}

				a:nth-child(2) {
					text-decoration: underline;
				}
			}
		}
	}

	.contain::before {
		content: '';
		position: absolute;
		width: 100%;
		height: 100%;

		background: repeating-conic-gradient(from var(--a), #45f3ff 0%, #45f3ff 10%, transparent 10%, transparent 80%, #45f3ff 100%);

		border-radius: 20px;
		animation: animate 2.5s linear infinite;
	}

	@property --a {
		syntax: "<angle>";
		inherits: false;
		initial-value: 0deg;
	}

	/*360度的环影效果*/
	@keyframes animate {
		0% {
			--a: 0deg;
		}

		100% {
			--a: 360deg;
		}
	}
}

.body::before {
	content: '';
	position: absolute;
	inset: 0;

	background: url("@/assets/black-background-02.png") fixed center;
	background-size: cover;
}
</style>
