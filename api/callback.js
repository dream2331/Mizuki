export default async function handler(req, res) {
	const code = req.query.code;
	const clientId = process.env.OAUTH_GITHUB_CLIENT_ID;
	const clientSecret = process.env.OAUTH_GITHUB_CLIENT_SECRET;

	if (!code || !clientId || !clientSecret) {
		res.status(400).send("缺少授权参数或环境变量");
		return;
	}

	const host = req.headers.host;
	const redirectUri = `https://${host}/api/callback`;

	const tokenRes = await fetch("https://github.com/login/oauth/access_token", {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			Accept: "application/json",
		},
		body: JSON.stringify({
			client_id: clientId,
			client_secret: clientSecret,
			code,
			redirect_uri: redirectUri,
		}),
	});

	const data = await tokenRes.json();
	const token = data.access_token || "";
	const payload = JSON.stringify({ token, provider: "github" });

	res.setHeader("Content-Type", "text/html; charset=utf-8");
	res.status(200).send(`<!doctype html><html><body><script>
	(function () {
		function receiveMessage(e) {
			window.opener.postMessage("authorization:github:success:" + ${JSON.stringify(payload)}, e.origin);
			window.removeEventListener("message", receiveMessage, false);
		}
		window.addEventListener("message", receiveMessage, false);
		if (window.opener) {
			window.opener.postMessage("authorizing:github", "*");
		}
	})();
	</script></body></html>`);
}
