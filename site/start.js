const app = document.querySelector("#app");
const key = "campus.activeRoom";
const rooms = ["501", "502"];
const invite = location.hash.slice(1).split("/");
if (invite[0] === "join") history.replaceState(null, "", location.pathname + location.search);

window.chooseRoom = () => {
  localStorage.removeItem(key);
  sessionStorage.removeItem("campusLocalAuth" + window.room);
  location.reload();
};

function show(content) {
  app.innerHTML = '<section class="welcome"><article><div class="school">五年级　 /　 校园小镇</div>' + content + '</article></section>';
}

async function unlock(room, code) {
  const response = await fetch("./classes.json");
  if (!response.ok) throw Error("名单暂时加载失败，请检查网络后重试。");
  const bytes = Uint8Array.from(atob((await response.json())[room]), c => c.charCodeAt(0));
  const clean = code.replace(/[-\s]/g, "").toUpperCase();
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(clean));
  const secret = await crypto.subtle.importKey("raw", digest, "AES-GCM", false, ["decrypt"]);
  try {
    const plain = await crypto.subtle.decrypt({name:"AES-GCM",iv:bytes.slice(0,12)},secret,bytes.slice(12));
    const data = JSON.parse(new TextDecoder().decode(plain));
    if (data.room !== room) throw Error();
    return data.names;
  } catch {
    throw Error("班级码与 " + room + " 班不匹配，请核对后重试。");
  }
}

async function enter(room, code) {
  window.room = room;
  const {localApi, hasSave} = await import("./local-store.js");
  if (room && !await hasSave()) {
    show('<h1>'+room+' 班</h1><form><label for="code">首次使用，请老师输入班级码</label><input id="code" type="password" autocomplete="off" required placeholder="可直接粘贴班级码"><button class="open">进入校园 →</button><p role="alert"></p></form><button class="back">← 返回选班</button>');
    app.querySelector(".back").onclick = window.chooseRoom;
    const form = app.querySelector("form");
    form.onsubmit = async event => {
      event.preventDefault();
      form.querySelector("button").disabled = true;
      try {
        window.roster = await unlock(room, form.elements.code.value);
        await launch(localApi);
      } catch (error) {
        form.querySelector("[role=alert]").textContent = error.message;
        form.querySelector("button").disabled = false;
      }
    };
    if (code) {
      form.elements.code.value = code;
      form.requestSubmit();
    }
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
if (invite[0] === "join" && rooms.includes(invite[1])) {
  await enter(invite[1], invite[2]);
} else if (saved === "legacy" || rooms.includes(saved)) {
  await enter(saved === "legacy" ? "" : saved);
} else {
  show('<h1>我们的校园</h1><p>选择班级，开始今天的课间时光</p><div class="rooms"><button data-id="501">501 班<span>36 位同学　→</span></button><button data-id="502">502 班<span>39 位同学　→</span></button></div><button class="back" data-id="">原班级与示例存档</button>');
  for (const button of app.querySelectorAll("[data-id]")) {
    button.onclick = () => {
      for (const item of app.querySelectorAll("button")) item.disabled = true;
      enter(button.dataset.id);
    };
  }
}
