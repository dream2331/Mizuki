import type { AnnouncementConfig } from "../types/config";

// 公告栏配置
export const announcementConfig: AnnouncementConfig = {
	title: "公告", // 公告标题，填空使用i18n字符串Key.announcement
	content: "刚开张，教程会陆续搬过来。galgame 和 AI 部署有想看的主题可以留言。", // 公告内容
	closable: true, // 允许用户关闭公告
	link: {
		enable: true, // 启用链接
		text: "关于本站", // 链接文本
		url: "/about/", // 链接 URL
		external: false, // 内部链接
	},
};
