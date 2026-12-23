const counts = {501:36, 502:39};
const app = document.querySelector("#app");
const key = "campus.activeRoom";
window.chooseRoom = () => {
  localStorage.removeItem(key);
  sessionStorage.removeItem("campusLocalAuth" + window.room);
  location.reload();
};

async function enter(room) {
  window.room = room;
  const {localApi, hasSave} = await import("./local-store.js");
  if (room && !await hasSave()) {
    app.innerHTML = '<section class="welcome"><article><small>首次启用</small><h1>'+room+' 班</h1><p>请选择老师保存的「'+room+'-班级启用.json」<br>名单只保存在这台设备的当前浏览器中。</p><label>载入本班名单<input type="file" accept=".json"></label><p role="alert"></p><button class="back">返回选班</button></article></section>';
    app.querySelector(".back").onclick = window.chooseRoom;
    app.querySelector("input").onchange = async event => {
      const file = event.target.files[0];
      if (!file) return;
      event.target.value = "";
      try {
        const {room:id,names} = JSON.parse(await file.text());
        if (id !== room || !Array.isArray(names) || names.length !== counts[room] ||
            new Set(names).size !== names.length || names.some(n=>typeof n !== "string" || !/^[\p{Script=Han}·]{2,15}$/u.test(n))) throw Error();
        window.roster = names;
      } catch {
        app.querySelector("[role=alert]").textContent = "文件不匹配，请选择 "+room+" 班的启用文件。";
        return;
      }
      await launch(localApi);
    };
    return;
  }
  await launch(localApi);
}
async function launch(api) {
  window.campusLocalApi = api;
  localStorage.setItem(key, window.room || "legacy");
  app.innerHTML = '<div class="loading-screen">正在打开校园…</div>';
  await import("./game.js");
}
const saved = localStorage.getItem(key);
if (saved === "legacy" || Object.hasOwn(counts,saved)) {
  await enter(saved === "legacy" ? "" : saved);
} else {
  app.innerHTML = '<section class="welcome"><article><small>五年级 · 校园小镇</small><h1>今天在哪个班上课？</h1><div class="rooms"><button data-id="501">501 班<span>36 名同学</span></button><button data-id="502">502 班<span>39 名同学</span></button></div><p>下次自动进入本班，点击校园左上角班名可切换。</p><button class="back" data-id="">进入原班级 / 示例班</button></article></section>';
  for (const button of app.querySelectorAll("[data-id]")) {
    button.onclick = () => {
      for (const item of app.querySelectorAll("button")) item.disabled = true;
      enter(button.dataset.id);
    };
  }
}
