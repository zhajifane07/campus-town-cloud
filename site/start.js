const config = await (await fetch('./cloud.json', {cache:'no-store'})).json();
const onPages = location.hostname.endsWith('.github.io');
if (onPages && !config.apiOrigin) {
  const message = document.querySelector('.loading-screen');
  message.querySelector('strong').textContent = '校园云存档尚未连接';
  message.querySelector('span').textContent = '云服务接通后，即可从这里进入班级校园。';
} else {
  window.campusApi = onPages ? new URL(config.apiOrigin).origin : location.origin;
  await import('./game.js');
}
