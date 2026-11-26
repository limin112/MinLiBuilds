// 只处理根路径 "/"：labs.minlibuilds.com 的首页显示 /labs/ 这一页；
// minlibuilds.com 的首页照常。/wukong/、/bili/、/thousandyears/ 是静态文件，两个域名下都能直接打开。
export async function onRequest({ request, next, env }) {
  const url = new URL(request.url)
  if (url.hostname.startsWith('labs.')) {
    url.pathname = '/labs/'
    return env.ASSETS.fetch(new Request(url.toString(), request))
  }
  return next()
}
