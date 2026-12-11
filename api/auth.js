export default function handler(req, res) {
	const clientId = process.env.OAUTH_GITHUB_CLIENT_ID;
	if (!clientId) {
		res.status(500).send("缺少 OAUTH_GITHUB_CLIENT_ID 环境变量");
		return;
	}
	const host = req.headers.host;
	const redirectUri = `https://${host}/api/callback`;
	const url = new URL("https://github.com/login/oauth/authorize");
	url.searchParams.set("client_id", clientId);
	url.searchParams.set("redirect_uri", redirectUri);
	url.searchParams.set("scope", "repo,user");
	res.redirect(302, url.toString());
}
