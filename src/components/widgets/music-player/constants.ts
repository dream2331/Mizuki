import type { Song } from "./types";

export const STORAGE_KEY_VOLUME = "music-player-volume";

export const DEFAULT_VOLUME = 0.7;

export const DEFAULT_COVER_URL = "/favicon/favicon.ico";

export const LOCAL_PLAYLIST: Song[] = [
	{
		id: 1,
		title: "DESIRE DREAM",
		artist: "絃鳥",
		cover: "/assets/desktop-banner/banner-1.webp",
		url: "/assets/music/url/song1.mp3",
		duration: 0,
	},
	{
		id: 2,
		title: "白線と未知",
		artist: "中島由貴",
		cover: "/assets/desktop-banner/banner-2.webp",
		url: "/assets/music/url/song2.mp3",
		duration: 0,
	},
	{
		id: 3,
		title: "檻鶴姫",
		artist: "霜月はるか",
		cover: "/assets/desktop-banner/banner-3.webp",
		url: "/assets/music/url/song3.mp3",
		duration: 0,
	},
	{
		id: 4,
		title: "影恋慕",
		artist: "豚乙女",
		cover: "/assets/desktop-banner/banner-4.webp",
		url: "/assets/music/url/song4.mp3",
		duration: 0,
	},
	{
		id: 5,
		title: "風花",
		artist: "NightinWhale / 鹿小丸",
		cover: "/assets/desktop-banner/banner-5.webp",
		url: "/assets/music/url/song5.mp3",
		duration: 0,
	},
	{
		id: 6,
		title: "眠りゆく芽吹き",
		artist: "ヰ世界情緒",
		cover: "/assets/desktop-banner/banner-1.webp",
		url: "/assets/music/url/song6.mp3",
		duration: 0,
	},
	{
		id: 7,
		title: "同じ高みへ",
		artist: "麻枝准",
		cover: "/assets/desktop-banner/banner-2.webp",
		url: "/assets/music/url/song7.mp3",
		duration: 0,
	},
	{
		id: 8,
		title: "NOX LUX",
		artist: "MYTH & ROID",
		cover: "/assets/desktop-banner/banner-3.webp",
		url: "/assets/music/url/song8.mp3",
		duration: 0,
	},
];

export const DEFAULT_SONG: Song = {
	title: "Sample Song",
	artist: "Sample Artist",
	cover: DEFAULT_COVER_URL,
	url: "",
	duration: 0,
	id: 0,
};

export const DEFAULT_METING_API =
	"https://www.bilibili.uno/api?server=:server&type=:type&id=:id&auth=:auth&r=:r";
export const DEFAULT_METING_ID = "14164869977";
export const DEFAULT_METING_SERVER = "netease";
export const DEFAULT_METING_TYPE = "playlist";

export const ERROR_DISPLAY_DURATION = 3000;
export const SKIP_ERROR_DELAY = 1000;
