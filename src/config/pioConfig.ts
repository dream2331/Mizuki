import type { PioConfig } from "../types/config";

// Pio 看板娘配置
export const pioConfig: PioConfig = {
	enable: true, // 启用看板娘
	models: ["/pio/models/NOIR/noir.model3.json"], // 默认模型路径
	position: "left", // 模型位置
	width: 280, // 默认宽度
	height: 250, // 默认高度
	mode: "draggable", // 默认为可拖拽模式
	hiddenOnMobile: true, // 默认在移动设备上隐藏
	hideAboutMenu: false, // 隐藏内置 About 菜单按钮
	dialog: {
		welcome: "欢迎来到千抚の小站～", // 欢迎词
		touch: [
			"今天也要好好看教程哦",
			"别戳啦，会害羞的",
			"这个站是做教程的啦",
			"再戳就要生气了哦",
		], // 触摸提示
		home: "点这里回首页～", // 首页提示
		skin: ["想看我换新衣服吗？", "新衣服好看吧～"], // 换装提示
		close: "下次再来玩呀～", // 关闭提示
		link: "/about/", // 关于链接
	},
};
