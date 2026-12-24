// src/catalog.mjs
var GAME_META = Object.fromEntries([["gomoku", "\u4E94\u5B50\u68CB", "\u68CB\u661F\u5E01", "#bd8b4e", "\u265F"], ["schulte", "\u8212\u5C14\u7279\u65B9\u683C", "\u4E13\u6CE8\u5E01", "#55a59b", "\u25A6"], ["memory", "\u8BB0\u5FC6\u7FFB\u7FFB\u4E50", "\u8BB0\u5FC6\u5E01", "#bc7fbd", "\u273F"], ["logic", "\u903B\u8F91\u4FA6\u63A2", "\u667A\u6167\u5E01", "#728fce", "\u2315"]].map(([id, name, label, color, icon]) => [id, { id, name, currency: id, label, color, icon }]));
var SLOT_LABELS = { outfit: "\u5957\u88C5", top: "\u4E0A\u88C5", bottom: "\u4E0B\u88C5", hat: "\u5E3D\u5B50", shoes: "\u978B\u5B50", wings: "\u7FC5\u8180", mount: "\u5750\u9A91", nameColor: "\u59D3\u540D\u989C\u8272", nameFrame: "\u59D3\u540D\u6846", nameBackground: "\u59D3\u540D\u80CC\u666F", avatar: "\u5934\u50CF", avatarFrame: "\u5934\u50CF\u6846", accessory: "\u914D\u9970" };
var palette = ["#6da4df", "#f5a17d", "#a8c87f", "#b398dc", "#edce78", "#7bc4bd", "#ec94b9", "#99adc3"];
var currencies = Object.keys(GAME_META);
var CATALOG = [];
function add(category, name, style, index, { gender = "all", tier = 1, theme = "\u6821\u56ED", free = false, parts } = {}) {
  const id = `${category}-${CATALOG.filter((x) => x.category === category).length + 1}`;
  const item = { id, name, category, gender, tier, price: free ? 0 : 18 + tier * 22 + index * 3, currency: currencies[index % 4], style, color: palette[index % 8], accent: palette[(index + 3) % 8], effect: tier >= 3 ? "sparkle" : "none", description: `${theme}\u7CFB\u5217\uFF1A${name}\uFF0C\u91C7\u7528${style}\u9020\u578B\uFF0C\u4EC5\u6539\u53D8\u5916\u89C2\uFF0C\u4E0D\u5F71\u54CD\u6BD4\u8D5B\u80FD\u529B\u3002`, theme, ...parts ? { parts } : {} };
  CATALOG.push(item);
  return item;
}
var school = ["\u822A\u6D77\u9886", "\u5B66\u9662\u9488\u7EC7", "\u8FD0\u52A8\u62C9\u94FE", "\u98DE\u884C\u5939\u514B", "\u4FA6\u63A2\u98CE\u8863", "\u5929\u6587\u62AB\u80A9", "\u56ED\u827A\u56F4\u88D9", "\u4E50\u961F\u793C\u670D", "\u5DE5\u88C5\u80CC\u5E26", "\u8857\u821E\u536B\u8863", "\u767B\u5C71\u51B2\u950B", "\u7BEE\u7403\u961F\u670D", "\u68D2\u7403\u5939\u514B", "\u673A\u5668\u4EBA\u94E0\u7532", "\u5B87\u822A\u8BAD\u7EC3", "\u9A91\u58EB\u77ED\u62AB\u98CE", "\u753B\u5BB6\u7F69\u886B", "\u53E4\u98CE\u4EA4\u9886", "\u6C49\u670D\u4E91\u80A9", "\u9B54\u6CD5\u5B66\u9662", "\u6D77\u6D0B\u63A2\u9669", "\u68EE\u6797\u5DE1\u62A4", "\u6C99\u6F20\u65C5\u4EBA", "\u6781\u5730\u79D1\u8003", "\u8D5B\u535A\u673A\u8F66", "\u8282\u65E5\u793C\u670D", "\u661F\u9645\u8230\u957F", "\u4E2D\u5F0F\u76D8\u6263", "\u5BAB\u5EF7\u9A6C\u7532", "\u96E8\u5929\u6597\u7BF7"];
for (const gender of ["boy", "girl"]) school.forEach((name, i) => add("outfit", `${name}${gender === "boy" ? "\u7537\u751F\u5957\u88C5" : "\u5973\u751F\u5957\u88C5"}`, ["sailor", "knit", "sport", "pilot", "detective", "cape", "apron", "formal", "overalls", "hoodie"][i % 10], i, { gender, tier: i < 10 ? 0 : 1, free: i < 4 }));
var forms = { top: ["\u7ACB\u9886\u886C\u886B", "\u4EA4\u9886\u77ED\u888D", "\u8FDE\u5E3D\u536B\u8863", "\u53CC\u6392\u6263\u793C\u670D", "\u673A\u80FD\u9A6C\u7532", "\u80CC\u5E26\u7F69\u886B", "\u7ED7\u7F1D\u68C9\u8863", "\u6761\u7EB9\u9488\u7EC7\u886B", "\u77ED\u62AB\u80A9", "\u9A91\u58EB\u80F8\u7532"], bottom: ["\u767E\u8936\u88D9", "\u9614\u817F\u88E4", "\u5DE5\u88C5\u77ED\u88E4", "\u80CC\u5E26\u957F\u88E4", "\u706F\u7B3C\u88E4", "\u8FD0\u52A8\u675F\u811A\u88E4", "\u9A91\u58EB\u62A4\u817F", "\u88D9\u88E4", "\u523A\u7EE3\u957F\u88D9", "\u767B\u5C71\u88E4"], hat: ["\u8D1D\u96F7\u5E3D", "\u5DEB\u5E08\u5C16\u5E3D", "\u5B87\u822A\u5934\u76D4", "\u732B\u8033\u5934\u9970", "\u4FA6\u63A2\u5E3D", "\u82B1\u73AF", "\u7687\u51A0", "\u98DE\u884C\u62A4\u76EE\u955C", "\u6C34\u624B\u5E3D", "\u9E7F\u89D2"], shoes: ["\u9AD8\u5E2E\u7403\u978B", "\u96E8\u9774", "\u767B\u5C71\u9774", "\u82AD\u857E\u978B", "\u9A91\u58EB\u9774", "\u5E06\u5E03\u978B", "\u8F6E\u6ED1\u978B", "\u6728\u5C50", "\u98DE\u884C\u77ED\u9774", "\u642D\u6263\u76AE\u978B"], wings: ["\u8776\u7FFC", "\u5929\u4F7F\u7FBD\u7FFC", "\u673A\u68B0\u7FFC", "\u8759\u8760\u7FFC", "\u873B\u8713\u7FFC", "\u51B0\u6676\u7FFC", "\u706B\u7130\u7FFC", "\u7EB8\u9E22\u7FFC", "\u53F6\u7247\u7FFC", "\u661F\u73AF\u7FFC"], mount: ["\u72EC\u89D2\u517D", "\u6728\u9A6C", "\u5C0F\u9F99", "\u6ED1\u677F", "\u60AC\u6D6E\u98DE\u8239", "\u5357\u74DC\u8F66", "\u7EB8\u98DE\u673A", "\u4E91\u6735", "\u9CB8\u9C7C", "\u673A\u68B0\u72AC"], accessory: ["\u9B54\u6CD5\u4E66", "\u661F\u661F\u9B54\u6756", "\u5C0F\u63D0\u7434", "\u63A2\u9669\u80CC\u5305", "\u671B\u8FDC\u955C", "\u82B1\u675F", "\u673A\u5668\u4EBA\u4F19\u4F34", "\u536B\u661F\u80CC\u5305", "\u706F\u7B3C", "\u76FE\u724C"] };
var prefixes = ["\u6668\u5149", "\u8FDC\u822A", "\u5947\u5883", "\u661F\u6CB3"];
for (const [slot, shapes] of Object.entries(forms)) {
  const count = ["top", "bottom", "wings", "mount", "accessory"].includes(slot) ? 40 : 30;
  for (let i = 0; i < count; i++) {
    const gender = ["top", "bottom"].includes(slot) ? i < 20 ? "boy" : "girl" : "all";
    const boyBottom = ["\u5B66\u9662\u76F4\u7B52\u88E4", "\u822A\u6D77\u77ED\u88E4", "\u5DE5\u88C5\u77ED\u88E4", "\u80CC\u5E26\u957F\u88E4", "\u706F\u7B3C\u88E4", "\u8FD0\u52A8\u675F\u811A\u88E4", "\u9A91\u58EB\u62A4\u817F", "\u673A\u80FD\u957F\u88E4", "\u76D8\u6263\u957F\u88E4", "\u767B\u5C71\u88E4"];
    const shape = slot === "bottom" && gender === "boy" ? boyBottom[i % 10] : shapes[i % 10];
    add(slot, `${prefixes[Math.floor(i / 10)]}${shape}${gender === "all" ? "" : gender === "boy" ? "\xB7\u7537\u751F" : "\xB7\u5973\u751F"}`, `${slot}-${i % 10}`, i, { gender, tier: Math.floor(i / 10) + 1 });
  }
}
var themes = [["\u897F\u6E38", "\u9F50\u5929\u5927\u5723", "\u7384\u5958\u6CD5\u5E08", "\u5929\u84EC\u5143\u5E05", "\u54EA\u5412\u83B2\u82B1", "\u767D\u9F99\u592A\u5B50", "\u5E7F\u5BD2\u4ED9\u5B50", "\u7476\u6C60\u4ED9\u5B50", "\u7D2B\u971E\u4ED9\u5B50"], ["\u8FEA\u8FE6\xB7\u5149\u4E4B\u82F1\u96C4", "\u5149\u4E4B\u6218\u58EB", "\u94F6\u6CB3\u5B88\u536B", "\u95EA\u8000\u82F1\u96C4", "\u661F\u4E91\u961F\u957F", "\u8679\u5149\u4F7F\u8005", "\u6708\u8F89\u6218\u59EC", "\u6781\u5149\u5C11\u5973", "\u661F\u8000\u5B88\u62A4"], ["\u5C0F\u9A6C", "\u5F69\u8679\u98DE\u9A6C", "\u661F\u5149\u72EC\u89D2\u517D", "\u82F9\u679C\u9A91\u58EB", "\u96F7\u9706\u5929\u9A6C", "\u7D2B\u60A6\u9B54\u6CD5\u5E08", "\u67D4\u67D4\u82B1\u8BED", "\u73CD\u5947\u793C\u670D", "\u78A7\u742A\u6D3E\u5BF9"], ["\u4F69\u5947", "\u4E54\u6CBB\u6050\u9F99", "\u6CE5\u5858\u63A2\u9669\u5BB6", "\u732A\u732A\u8239\u957F", "\u68EE\u6797\u5C0F\u9A91\u58EB", "\u4F69\u5947\u96E8\u8863", "\u82CF\u897F\u7F8A\u7F8A", "\u745E\u8D1D\u5361\u5154\u5154", "\u827E\u7C73\u4E3D\u5927\u8C61"]];
for (const [theme, ...names] of themes) for (let i = 0; i < 10; i++) {
  const gender = i < 4 ? "boy" : "girl";
  const top = add("top", `${names[i % 8]}\u4E0A\u8863`, theme.includes("\u897F\u6E38") ? "armor" : theme.includes("\u8FEA\u8FE6") ? "hero" : theme.includes("\u5C0F\u9A6C") ? "pony" : "pig", i + 60, { gender, tier: 4, theme });
  const bottom = add("bottom", `${names[i % 8]}\u4E0B\u88C5`, top.style, i + 60, { gender, tier: 4, theme });
  add("outfit", `${names[i % 8]}\u5178\u85CF\u5957\u88C5${i >= 8 ? "\xB7\u5E86\u5178" : ""}`, top.style, i + 60, { gender, tier: 4, theme, parts: { top: top.id, bottom: bottom.id } });
}
var ornaments = ["\u661F\u8F68", "\u82B1\u56ED", "\u6D77\u6D6A", "\u732B\u54AA", "\u50CF\u7D20", "\u4E66\u9875", "\u7687\u51A0", "\u7FBD\u6BDB", "\u9F7F\u8F6E", "\u6C34\u6676", "\u7AF9\u53F6", "\u706B\u7130", "\u97F3\u7B26", "\u5F69\u8679", "\u96EA\u82B1", "\u8D1D\u58F3", "\u8774\u8776", "\u4E91\u6735", "\u6708\u4EAE", "\u592A\u9633", "\u706F\u7B3C", "\u94F6\u6CB3", "\u8702\u5DE2", "\u6A61\u679C"];
for (const slot of ["nameColor", "nameFrame", "nameBackground", "avatar", "avatarFrame"]) ornaments.forEach((n, i) => add(slot, `${n}${SLOT_LABELS[slot]}`, `${slot}-${i % 8}`, i, { tier: 1 + Math.floor(i / 8) }));
add("wings", "\u6821\u56ED\u8D60\u793C\xB7\u7EB8\u9E22\u521D\u7FFC", "wings-7", 0, { tier: 0, free: true, theme: "\u5165\u5B66\u8D60\u793C" });
var getItem = (id) => CATALOG.find((x) => x.id === id);
for (const outfit of CATALOG.filter((x) => x.category === "outfit" && !x.parts)) {
  const top = add("top", outfit.name.replace("\u5957\u88C5", "\u4E0A\u8863"), outfit.style, 0, { gender: outfit.gender, tier: outfit.tier, theme: outfit.theme, free: outfit.price === 0 });
  const bottom = add("bottom", outfit.name.replace("\u5957\u88C5", outfit.gender === "girl" ? "\u88D9\u88E4" : "\u957F\u88E4"), outfit.style, 0, { gender: outfit.gender, tier: outfit.tier, theme: outfit.theme, free: outfit.price === 0 });
  outfit.parts = { top: top.id, bottom: bottom.id };
}
for (const outfit of CATALOG.filter((x) => x.category === "outfit" && x.parts)) {
  const parts = Object.values(outfit.parts).map(getItem);
  parts.forEach((part, index) => {
    part.currency = outfit.currency;
    part.price = index === 0 ? Math.ceil(outfit.price * 0.55) : outfit.price - Math.ceil(outfit.price * 0.55);
    part.color = outfit.color;
    part.accent = outfit.accent;
  });
}
var apexModels = { armor: { hat: 6, shoes: 4, wings: 6, mount: 2, nameFrame: 2 }, hero: { hat: 2, shoes: 8, wings: 2, mount: 4, nameFrame: 4 }, pony: { hat: 9, shoes: 3, wings: 0, mount: 0, nameFrame: 5 }, pig: { hat: 8, shoes: 1, wings: 7, mount: 1, nameFrame: 1 } };
var apexNames = { armor: { hat: "\u7965\u4E91\u5B9D\u51A0", shoes: "\u8E0F\u4E91\u6218\u9774", wings: "\u4E09\u6627\u706B\u7FFC", mount: "\u795E\u9F99\u5750\u9A91", nameFrame: "\u4ED9\u5BAB\u91D1\u7EB9\u6846" }, hero: { hat: "\u5149\u80FD\u5934\u76D4", shoes: "\u661F\u9645\u6218\u9774", wings: "\u7B49\u79BB\u5B50\u5149\u7FFC", mount: "\u94F6\u6CB3\u5DE1\u822A\u8247", nameFrame: "\u5149\u4E4B\u80FD\u91CF\u6846" }, pony: { hat: "\u661F\u94BB\u72EC\u89D2\u51A0", shoes: "\u5F69\u8679\u821E\u978B", wings: "\u68A6\u5E7B\u8776\u7FFC", mount: "\u661F\u5149\u72EC\u89D2\u517D", nameFrame: "\u53CB\u8C0A\u5F69\u8679\u6846" }, pig: { hat: "\u822A\u6D77\u5C0F\u5E3D", shoes: "\u6CE5\u5858\u96E8\u9774", wings: "\u6B22\u4E50\u7EB8\u9E22\u7FFC", mount: "\u7AE5\u8BDD\u6447\u6447\u9A6C", nameFrame: "\u7AE5\u8DA3\u7ED8\u672C\u6846" } };
CATALOG.filter((x) => x.category === "outfit" && x.tier === 4).forEach((outfit, index) => {
  outfit.price = 2400 + index % 10 * 100 + Math.floor(index / 10) * 100;
  const title = outfit.name.replace("\u5178\u85CF\u5957\u88C5", "");
  for (const slot of ["hat", "shoes", "wings", "mount", "nameFrame"]) {
    const item = add(slot, `${title}\xB7${apexNames[outfit.style][slot]}`, `${slot}-${apexModels[outfit.style][slot]}`, index, { gender: outfit.gender, tier: 4, theme: outfit.theme });
    item.color = outfit.color;
    item.accent = outfit.accent;
    item.currency = outfit.currency;
    outfit.parts[slot] = item.id;
  }
  const weights = { top: 22, bottom: 16, hat: 9, shoes: 8, wings: 14, mount: 23, nameFrame: 8 };
  let assigned = 0;
  for (const [slot, id] of Object.entries(outfit.parts)) {
    const item = getItem(id);
    item.price = slot === "nameFrame" ? outfit.price - assigned : Math.floor(outfit.price * weights[slot] / 100);
    assigned += item.price;
  }
});
function getPurchaseCost(id, inventory = []) {
  const item = getItem(id);
  if (!item) return null;
  const cost = { ...item.cost || { [item.currency]: item.price } };
  for (const partId of Object.values(item.parts || {})) {
    if (!inventory.includes(partId)) continue;
    const part = getItem(partId);
    for (const [currency, amount] of Object.entries(part.cost || { [part.currency]: part.price })) {
      if (Object.hasOwn(cost, currency)) cost[currency] = Math.max(0, cost[currency] - amount);
    }
  }
  return cost;
}

// node_modules/@noble/hashes/esm/utils.js
function isBytes(a) {
  return a instanceof Uint8Array || ArrayBuffer.isView(a) && a.constructor.name === "Uint8Array";
}
function anumber(n) {
  if (!Number.isSafeInteger(n) || n < 0)
    throw new Error("positive integer expected, got " + n);
}
function abytes(b, ...lengths) {
  if (!isBytes(b))
    throw new Error("Uint8Array expected");
  if (lengths.length > 0 && !lengths.includes(b.length))
    throw new Error("Uint8Array expected of length " + lengths + ", got length=" + b.length);
}
function ahash(h) {
  if (typeof h !== "function" || typeof h.create !== "function")
    throw new Error("Hash should be wrapped by utils.createHasher");
  anumber(h.outputLen);
  anumber(h.blockLen);
}
function aexists(instance, checkFinished = true) {
  if (instance.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (checkFinished && instance.finished)
    throw new Error("Hash#digest() has already been called");
}
function aoutput(out, instance) {
  abytes(out);
  const min = instance.outputLen;
  if (out.length < min) {
    throw new Error("digestInto() expects output buffer of length at least " + min);
  }
}
function u32(arr) {
  return new Uint32Array(arr.buffer, arr.byteOffset, Math.floor(arr.byteLength / 4));
}
function clean(...arrays) {
  for (let i = 0; i < arrays.length; i++) {
    arrays[i].fill(0);
  }
}
function createView(arr) {
  return new DataView(arr.buffer, arr.byteOffset, arr.byteLength);
}
function rotr(word, shift) {
  return word << 32 - shift | word >>> shift;
}
function rotl(word, shift) {
  return word << shift | word >>> 32 - shift >>> 0;
}
var isLE = /* @__PURE__ */ (() => new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68)();
function byteSwap(word) {
  return word << 24 & 4278190080 | word << 8 & 16711680 | word >>> 8 & 65280 | word >>> 24 & 255;
}
function byteSwap32(arr) {
  for (let i = 0; i < arr.length; i++) {
    arr[i] = byteSwap(arr[i]);
  }
  return arr;
}
var swap32IfBE = isLE ? (u) => u : byteSwap32;
function utf8ToBytes(str) {
  if (typeof str !== "string")
    throw new Error("string expected");
  return new Uint8Array(new TextEncoder().encode(str));
}
function toBytes(data) {
  if (typeof data === "string")
    data = utf8ToBytes(data);
  abytes(data);
  return data;
}
function kdfInputToBytes(data) {
  if (typeof data === "string")
    data = utf8ToBytes(data);
  abytes(data);
  return data;
}
function checkOpts(defaults, opts) {
  if (opts !== void 0 && {}.toString.call(opts) !== "[object Object]")
    throw new Error("options should be object or undefined");
  const merged = Object.assign(defaults, opts);
  return merged;
}
var Hash = class {
};
function createHasher(hashCons) {
  const hashC = (msg) => hashCons().update(toBytes(msg)).digest();
  const tmp = hashCons();
  hashC.outputLen = tmp.outputLen;
  hashC.blockLen = tmp.blockLen;
  hashC.create = () => hashCons();
  return hashC;
}

// node_modules/@noble/hashes/esm/hmac.js
var HMAC = class extends Hash {
  constructor(hash, _key) {
    super();
    this.finished = false;
    this.destroyed = false;
    ahash(hash);
    const key = toBytes(_key);
    this.iHash = hash.create();
    if (typeof this.iHash.update !== "function")
      throw new Error("Expected instance of class which extends utils.Hash");
    this.blockLen = this.iHash.blockLen;
    this.outputLen = this.iHash.outputLen;
    const blockLen = this.blockLen;
    const pad = new Uint8Array(blockLen);
    pad.set(key.length > blockLen ? hash.create().update(key).digest() : key);
    for (let i = 0; i < pad.length; i++)
      pad[i] ^= 54;
    this.iHash.update(pad);
    this.oHash = hash.create();
    for (let i = 0; i < pad.length; i++)
      pad[i] ^= 54 ^ 92;
    this.oHash.update(pad);
    clean(pad);
  }
  update(buf) {
    aexists(this);
    this.iHash.update(buf);
    return this;
  }
  digestInto(out) {
    aexists(this);
    abytes(out, this.outputLen);
    this.finished = true;
    this.iHash.digestInto(out);
    this.oHash.update(out);
    this.oHash.digestInto(out);
    this.destroy();
  }
  digest() {
    const out = new Uint8Array(this.oHash.outputLen);
    this.digestInto(out);
    return out;
  }
  _cloneInto(to) {
    to || (to = Object.create(Object.getPrototypeOf(this), {}));
    const { oHash, iHash, finished, destroyed, blockLen, outputLen } = this;
    to = to;
    to.finished = finished;
    to.destroyed = destroyed;
    to.blockLen = blockLen;
    to.outputLen = outputLen;
    to.oHash = oHash._cloneInto(to.oHash);
    to.iHash = iHash._cloneInto(to.iHash);
    return to;
  }
  clone() {
    return this._cloneInto();
  }
  destroy() {
    this.destroyed = true;
    this.oHash.destroy();
    this.iHash.destroy();
  }
};
var hmac = (hash, key, message) => new HMAC(hash, key).update(message).digest();
hmac.create = (hash, key) => new HMAC(hash, key);

// node_modules/@noble/hashes/esm/pbkdf2.js
function pbkdf2Init(hash, _password, _salt, _opts) {
  ahash(hash);
  const opts = checkOpts({ dkLen: 32, asyncTick: 10 }, _opts);
  const { c, dkLen, asyncTick } = opts;
  anumber(c);
  anumber(dkLen);
  anumber(asyncTick);
  if (c < 1)
    throw new Error("iterations (c) should be >= 1");
  const password = kdfInputToBytes(_password);
  const salt = kdfInputToBytes(_salt);
  const DK = new Uint8Array(dkLen);
  const PRF = hmac.create(hash, password);
  const PRFSalt = PRF._cloneInto().update(salt);
  return { c, dkLen, asyncTick, DK, PRF, PRFSalt };
}
function pbkdf2Output(PRF, PRFSalt, DK, prfW, u) {
  PRF.destroy();
  PRFSalt.destroy();
  if (prfW)
    prfW.destroy();
  clean(u);
  return DK;
}
function pbkdf2(hash, password, salt, opts) {
  const { c, dkLen, DK, PRF, PRFSalt } = pbkdf2Init(hash, password, salt, opts);
  let prfW;
  const arr = new Uint8Array(4);
  const view = createView(arr);
  const u = new Uint8Array(PRF.outputLen);
  for (let ti = 1, pos = 0; pos < dkLen; ti++, pos += PRF.outputLen) {
    const Ti = DK.subarray(pos, pos + PRF.outputLen);
    view.setInt32(0, ti, false);
    (prfW = PRFSalt._cloneInto(prfW)).update(arr).digestInto(u);
    Ti.set(u.subarray(0, Ti.length));
    for (let ui = 1; ui < c; ui++) {
      PRF._cloneInto(prfW).update(u).digestInto(u);
      for (let i = 0; i < Ti.length; i++)
        Ti[i] ^= u[i];
    }
  }
  return pbkdf2Output(PRF, PRFSalt, DK, prfW, u);
}

// node_modules/@noble/hashes/esm/_md.js
function setBigUint64(view, byteOffset, value, isLE2) {
  if (typeof view.setBigUint64 === "function")
    return view.setBigUint64(byteOffset, value, isLE2);
  const _32n = BigInt(32);
  const _u32_max = BigInt(4294967295);
  const wh = Number(value >> _32n & _u32_max);
  const wl = Number(value & _u32_max);
  const h = isLE2 ? 4 : 0;
  const l = isLE2 ? 0 : 4;
  view.setUint32(byteOffset + h, wh, isLE2);
  view.setUint32(byteOffset + l, wl, isLE2);
}
function Chi(a, b, c) {
  return a & b ^ ~a & c;
}
function Maj(a, b, c) {
  return a & b ^ a & c ^ b & c;
}
var HashMD = class extends Hash {
  constructor(blockLen, outputLen, padOffset, isLE2) {
    super();
    this.finished = false;
    this.length = 0;
    this.pos = 0;
    this.destroyed = false;
    this.blockLen = blockLen;
    this.outputLen = outputLen;
    this.padOffset = padOffset;
    this.isLE = isLE2;
    this.buffer = new Uint8Array(blockLen);
    this.view = createView(this.buffer);
  }
  update(data) {
    aexists(this);
    data = toBytes(data);
    abytes(data);
    const { view, buffer, blockLen } = this;
    const len = data.length;
    for (let pos = 0; pos < len; ) {
      const take = Math.min(blockLen - this.pos, len - pos);
      if (take === blockLen) {
        const dataView = createView(data);
        for (; blockLen <= len - pos; pos += blockLen)
          this.process(dataView, pos);
        continue;
      }
      buffer.set(data.subarray(pos, pos + take), this.pos);
      this.pos += take;
      pos += take;
      if (this.pos === blockLen) {
        this.process(view, 0);
        this.pos = 0;
      }
    }
    this.length += data.length;
    this.roundClean();
    return this;
  }
  digestInto(out) {
    aexists(this);
    aoutput(out, this);
    this.finished = true;
    const { buffer, view, blockLen, isLE: isLE2 } = this;
    let { pos } = this;
    buffer[pos++] = 128;
    clean(this.buffer.subarray(pos));
    if (this.padOffset > blockLen - pos) {
      this.process(view, 0);
      pos = 0;
    }
    for (let i = pos; i < blockLen; i++)
      buffer[i] = 0;
    setBigUint64(view, blockLen - 8, BigInt(this.length * 8), isLE2);
    this.process(view, 0);
    const oview = createView(out);
    const len = this.outputLen;
    if (len % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const outLen = len / 4;
    const state = this.get();
    if (outLen > state.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let i = 0; i < outLen; i++)
      oview.setUint32(4 * i, state[i], isLE2);
  }
  digest() {
    const { buffer, outputLen } = this;
    this.digestInto(buffer);
    const res = buffer.slice(0, outputLen);
    this.destroy();
    return res;
  }
  _cloneInto(to) {
    to || (to = new this.constructor());
    to.set(...this.get());
    const { blockLen, buffer, length, finished, destroyed, pos } = this;
    to.destroyed = destroyed;
    to.finished = finished;
    to.length = length;
    to.pos = pos;
    if (length % blockLen)
      to.buffer.set(buffer);
    return to;
  }
  clone() {
    return this._cloneInto();
  }
};
var SHA256_IV = /* @__PURE__ */ Uint32Array.from([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]);

// node_modules/@noble/hashes/esm/sha2.js
var SHA256_K = /* @__PURE__ */ Uint32Array.from([
  1116352408,
  1899447441,
  3049323471,
  3921009573,
  961987163,
  1508970993,
  2453635748,
  2870763221,
  3624381080,
  310598401,
  607225278,
  1426881987,
  1925078388,
  2162078206,
  2614888103,
  3248222580,
  3835390401,
  4022224774,
  264347078,
  604807628,
  770255983,
  1249150122,
  1555081692,
  1996064986,
  2554220882,
  2821834349,
  2952996808,
  3210313671,
  3336571891,
  3584528711,
  113926993,
  338241895,
  666307205,
  773529912,
  1294757372,
  1396182291,
  1695183700,
  1986661051,
  2177026350,
  2456956037,
  2730485921,
  2820302411,
  3259730800,
  3345764771,
  3516065817,
  3600352804,
  4094571909,
  275423344,
  430227734,
  506948616,
  659060556,
  883997877,
  958139571,
  1322822218,
  1537002063,
  1747873779,
  1955562222,
  2024104815,
  2227730452,
  2361852424,
  2428436474,
  2756734187,
  3204031479,
  3329325298
]);
var SHA256_W = /* @__PURE__ */ new Uint32Array(64);
var SHA256 = class extends HashMD {
  constructor(outputLen = 32) {
    super(64, outputLen, 8, false);
    this.A = SHA256_IV[0] | 0;
    this.B = SHA256_IV[1] | 0;
    this.C = SHA256_IV[2] | 0;
    this.D = SHA256_IV[3] | 0;
    this.E = SHA256_IV[4] | 0;
    this.F = SHA256_IV[5] | 0;
    this.G = SHA256_IV[6] | 0;
    this.H = SHA256_IV[7] | 0;
  }
  get() {
    const { A, B, C, D, E, F, G, H } = this;
    return [A, B, C, D, E, F, G, H];
  }
  // prettier-ignore
  set(A, B, C, D, E, F, G, H) {
    this.A = A | 0;
    this.B = B | 0;
    this.C = C | 0;
    this.D = D | 0;
    this.E = E | 0;
    this.F = F | 0;
    this.G = G | 0;
    this.H = H | 0;
  }
  process(view, offset) {
    for (let i = 0; i < 16; i++, offset += 4)
      SHA256_W[i] = view.getUint32(offset, false);
    for (let i = 16; i < 64; i++) {
      const W15 = SHA256_W[i - 15];
      const W2 = SHA256_W[i - 2];
      const s0 = rotr(W15, 7) ^ rotr(W15, 18) ^ W15 >>> 3;
      const s1 = rotr(W2, 17) ^ rotr(W2, 19) ^ W2 >>> 10;
      SHA256_W[i] = s1 + SHA256_W[i - 7] + s0 + SHA256_W[i - 16] | 0;
    }
    let { A, B, C, D, E, F, G, H } = this;
    for (let i = 0; i < 64; i++) {
      const sigma1 = rotr(E, 6) ^ rotr(E, 11) ^ rotr(E, 25);
      const T1 = H + sigma1 + Chi(E, F, G) + SHA256_K[i] + SHA256_W[i] | 0;
      const sigma0 = rotr(A, 2) ^ rotr(A, 13) ^ rotr(A, 22);
      const T2 = sigma0 + Maj(A, B, C) | 0;
      H = G;
      G = F;
      F = E;
      E = D + T1 | 0;
      D = C;
      C = B;
      B = A;
      A = T1 + T2 | 0;
    }
    A = A + this.A | 0;
    B = B + this.B | 0;
    C = C + this.C | 0;
    D = D + this.D | 0;
    E = E + this.E | 0;
    F = F + this.F | 0;
    G = G + this.G | 0;
    H = H + this.H | 0;
    this.set(A, B, C, D, E, F, G, H);
  }
  roundClean() {
    clean(SHA256_W);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0);
    clean(this.buffer);
  }
};
var sha256 = /* @__PURE__ */ createHasher(() => new SHA256());

// node_modules/@noble/hashes/esm/scrypt.js
function XorAndSalsa(prev, pi, input, ii, out, oi) {
  let y00 = prev[pi++] ^ input[ii++], y01 = prev[pi++] ^ input[ii++];
  let y02 = prev[pi++] ^ input[ii++], y03 = prev[pi++] ^ input[ii++];
  let y04 = prev[pi++] ^ input[ii++], y05 = prev[pi++] ^ input[ii++];
  let y06 = prev[pi++] ^ input[ii++], y07 = prev[pi++] ^ input[ii++];
  let y08 = prev[pi++] ^ input[ii++], y09 = prev[pi++] ^ input[ii++];
  let y10 = prev[pi++] ^ input[ii++], y11 = prev[pi++] ^ input[ii++];
  let y12 = prev[pi++] ^ input[ii++], y13 = prev[pi++] ^ input[ii++];
  let y14 = prev[pi++] ^ input[ii++], y15 = prev[pi++] ^ input[ii++];
  let x00 = y00, x01 = y01, x02 = y02, x03 = y03, x04 = y04, x05 = y05, x06 = y06, x07 = y07, x08 = y08, x09 = y09, x10 = y10, x11 = y11, x12 = y12, x13 = y13, x14 = y14, x15 = y15;
  for (let i = 0; i < 8; i += 2) {
    x04 ^= rotl(x00 + x12 | 0, 7);
    x08 ^= rotl(x04 + x00 | 0, 9);
    x12 ^= rotl(x08 + x04 | 0, 13);
    x00 ^= rotl(x12 + x08 | 0, 18);
    x09 ^= rotl(x05 + x01 | 0, 7);
    x13 ^= rotl(x09 + x05 | 0, 9);
    x01 ^= rotl(x13 + x09 | 0, 13);
    x05 ^= rotl(x01 + x13 | 0, 18);
    x14 ^= rotl(x10 + x06 | 0, 7);
    x02 ^= rotl(x14 + x10 | 0, 9);
    x06 ^= rotl(x02 + x14 | 0, 13);
    x10 ^= rotl(x06 + x02 | 0, 18);
    x03 ^= rotl(x15 + x11 | 0, 7);
    x07 ^= rotl(x03 + x15 | 0, 9);
    x11 ^= rotl(x07 + x03 | 0, 13);
    x15 ^= rotl(x11 + x07 | 0, 18);
    x01 ^= rotl(x00 + x03 | 0, 7);
    x02 ^= rotl(x01 + x00 | 0, 9);
    x03 ^= rotl(x02 + x01 | 0, 13);
    x00 ^= rotl(x03 + x02 | 0, 18);
    x06 ^= rotl(x05 + x04 | 0, 7);
    x07 ^= rotl(x06 + x05 | 0, 9);
    x04 ^= rotl(x07 + x06 | 0, 13);
    x05 ^= rotl(x04 + x07 | 0, 18);
    x11 ^= rotl(x10 + x09 | 0, 7);
    x08 ^= rotl(x11 + x10 | 0, 9);
    x09 ^= rotl(x08 + x11 | 0, 13);
    x10 ^= rotl(x09 + x08 | 0, 18);
    x12 ^= rotl(x15 + x14 | 0, 7);
    x13 ^= rotl(x12 + x15 | 0, 9);
    x14 ^= rotl(x13 + x12 | 0, 13);
    x15 ^= rotl(x14 + x13 | 0, 18);
  }
  out[oi++] = y00 + x00 | 0;
  out[oi++] = y01 + x01 | 0;
  out[oi++] = y02 + x02 | 0;
  out[oi++] = y03 + x03 | 0;
  out[oi++] = y04 + x04 | 0;
  out[oi++] = y05 + x05 | 0;
  out[oi++] = y06 + x06 | 0;
  out[oi++] = y07 + x07 | 0;
  out[oi++] = y08 + x08 | 0;
  out[oi++] = y09 + x09 | 0;
  out[oi++] = y10 + x10 | 0;
  out[oi++] = y11 + x11 | 0;
  out[oi++] = y12 + x12 | 0;
  out[oi++] = y13 + x13 | 0;
  out[oi++] = y14 + x14 | 0;
  out[oi++] = y15 + x15 | 0;
}
function BlockMix(input, ii, out, oi, r) {
  let head = oi + 0;
  let tail = oi + 16 * r;
  for (let i = 0; i < 16; i++)
    out[tail + i] = input[ii + (2 * r - 1) * 16 + i];
  for (let i = 0; i < r; i++, head += 16, ii += 16) {
    XorAndSalsa(out, tail, input, ii, out, head);
    if (i > 0)
      tail += 16;
    XorAndSalsa(out, head, input, ii += 16, out, tail);
  }
}
function scryptInit(password, salt, _opts) {
  const opts = checkOpts({
    dkLen: 32,
    asyncTick: 10,
    maxmem: 1024 ** 3 + 1024
  }, _opts);
  const { N, r, p, dkLen, asyncTick, maxmem, onProgress } = opts;
  anumber(N);
  anumber(r);
  anumber(p);
  anumber(dkLen);
  anumber(asyncTick);
  anumber(maxmem);
  if (onProgress !== void 0 && typeof onProgress !== "function")
    throw new Error("progressCb should be function");
  const blockSize = 128 * r;
  const blockSize32 = blockSize / 4;
  const pow32 = Math.pow(2, 32);
  if (N <= 1 || (N & N - 1) !== 0 || N > pow32) {
    throw new Error("Scrypt: N must be larger than 1, a power of 2, and less than 2^32");
  }
  if (p < 0 || p > (pow32 - 1) * 32 / blockSize) {
    throw new Error("Scrypt: p must be a positive integer less than or equal to ((2^32 - 1) * 32) / (128 * r)");
  }
  if (dkLen < 0 || dkLen > (pow32 - 1) * 32) {
    throw new Error("Scrypt: dkLen should be positive integer less than or equal to (2^32 - 1) * 32");
  }
  const memUsed = blockSize * (N + p);
  if (memUsed > maxmem) {
    throw new Error("Scrypt: memused is bigger than maxMem. Expected 128 * r * (N + p) > maxmem of " + maxmem);
  }
  const B = pbkdf2(sha256, password, salt, { c: 1, dkLen: blockSize * p });
  const B32 = u32(B);
  const V = u32(new Uint8Array(blockSize * N));
  const tmp = u32(new Uint8Array(blockSize));
  let blockMixCb = () => {
  };
  if (onProgress) {
    const totalBlockMix = 2 * N * p;
    const callbackPer = Math.max(Math.floor(totalBlockMix / 1e4), 1);
    let blockMixCnt = 0;
    blockMixCb = () => {
      blockMixCnt++;
      if (onProgress && (!(blockMixCnt % callbackPer) || blockMixCnt === totalBlockMix))
        onProgress(blockMixCnt / totalBlockMix);
    };
  }
  return { N, r, p, dkLen, blockSize32, V, B32, B, tmp, blockMixCb, asyncTick };
}
function scryptOutput(password, dkLen, B, V, tmp) {
  const res = pbkdf2(sha256, password, B, { c: 1, dkLen });
  clean(B, V, tmp);
  return res;
}
function scrypt(password, salt, opts) {
  const { N, r, p, dkLen, blockSize32, V, B32, B, tmp, blockMixCb } = scryptInit(password, salt, opts);
  swap32IfBE(B32);
  for (let pi = 0; pi < p; pi++) {
    const Pi = blockSize32 * pi;
    for (let i = 0; i < blockSize32; i++)
      V[i] = B32[Pi + i];
    for (let i = 0, pos = 0; i < N - 1; i++) {
      BlockMix(V, pos, V, pos += blockSize32, r);
      blockMixCb();
    }
    BlockMix(V, (N - 1) * blockSize32, B32, Pi, r);
    blockMixCb();
    for (let i = 0; i < N; i++) {
      const j = B32[Pi + blockSize32 - 16] % N;
      for (let k = 0; k < blockSize32; k++)
        tmp[k] = B32[Pi + k] ^ V[j * blockSize32 + k];
      BlockMix(tmp, 0, B32, Pi, r);
      blockMixCb();
    }
  }
  swap32IfBE(B32);
  return scryptOutput(password, dkLen, B, V, tmp);
}

// server/browser-domain.mjs
var currencies2 = Object.keys(GAME_META);
function fail(message, status = 400) {
  throw Object.assign(new Error(message), { status });
}
var randomUUID = () => crypto.randomUUID();
var hex = (a) => Array.from(a, (x) => x.toString(16).padStart(2, "0")).join("");
function hashPassword(password, salt = hex(crypto.getRandomValues(new Uint8Array(16)))) {
  return salt + ":" + hex(scrypt(password, salt, { N: 16384, r: 8, p: 1, dkLen: 32 }));
}
function checkPassword(password, hash) {
  return typeof password === "string" && hashPassword(password, hash.split(":")[0]) === hash;
}
function newStudent(name, gender, index = 0, id = randomUUID()) {
  const bases = CATALOG.filter((x) => x.category === "outfit" && x.gender === gender && x.price === 0);
  const base = bases[index % bases.length];
  const student = { id, name, gender, passwordSet: false, passwordHash: "0".repeat(32) + ":" + "0".repeat(64), epoch: randomUUID(), wallet: Object.fromEntries(currencies2.map((k) => [k, 0])), inventory: [base.id, ...Object.values(base.parts || {})], equipped: { outfit: base.id }, stats: {}, history: [], ledger: [] };
  if (index % 10 === 0) {
    const wing = CATALOG.find((x) => x.category === "wings" && x.price === 0);
    student.inventory.push(wing.id);
    student.equipped.wings = wing.id;
  }
  return student;
}
function initialState() {
  const names = [...Array.from({ length: 39 }, (_, i) => "\u793A\u4F8B\u540C\u5B66" + String(i + 1).padStart(2, "0")), "\u738B\u8001\u5E08", "\u9648\u8001\u5E08", "\u8D75\u8001\u5E08"];
  return { schema: 1, version: 0, epoch: randomUUID(), settings: { latitude: 39.05, longitude: 115.96, weather: "auto", weatherIntensity: 0.6 }, students: names.map((n, i) => newStudent(n, i < 19 || i >= 39 ? "boy" : "girl", i, `student-${i + 1}`)), matches: {}, records: [], archives: [], weatherSeeds: {} };
}
function publicStudent(s) {
  return { id: s.id, name: s.name, gender: s.gender, isTeacher: ["student-40", "student-41", "student-42"].includes(s.id), needsSetup: s.passwordSet === false, equipped: s.equipped, stats: s.stats };
}
function changeGender(s,gender){
    s.gender = gender;
    const base = newStudent(s.name, s.gender, 1, s.id);
    for (const part of base.inventory) if (!s.inventory.includes(part)) s.inventory.push(part);
    for (const [slot, id] of Object.entries(s.equipped)) {
      const item = CATALOG.find((x) => x.id === id);
      if (!item || !["all", s.gender].includes(item.gender)) delete s.equipped[slot];
    }
    if (!s.equipped.outfit && !s.equipped.top) s.equipped.outfit = base.equipped.outfit;
}
function fullStudent(s) {
  const { passwordHash, epoch, ...visible } = s;
  return visible;
}
function getStudent(state, id) {
  return state.students.find((s) => s.id === id) || fail("\u627E\u4E0D\u5230\u5B66\u751F", 404);
}
function audit(state, type, data) {
  state.records.push({ id: randomUUID(), type, at: (/* @__PURE__ */ new Date()).toISOString(), ...data });
  delete state.lastEdit;
  state.version++;
}
function purchase(state, student, id) {
  const item = getItem(id) || fail("\u5546\u54C1\u4E0D\u5B58\u5728", 404);
  if (item.gender !== "all" && item.gender !== student.gender) fail("\u8BE5\u5546\u54C1\u4E0D\u9002\u5408\u6B64\u8D26\u53F7");
  if (student.inventory.includes(id)) fail("\u5DF2\u7ECF\u62E5\u6709\u8BE5\u5546\u54C1", 409);
  const cost = getPurchaseCost(id, student.inventory);
  for (const [key, value] of Object.entries(cost)) if (student.wallet[key] < value) fail("\u4EE3\u5E01\u4F59\u989D\u4E0D\u8DB3");
  for (const [key, value] of Object.entries(cost)) {
    student.wallet[key] -= value;
    student.ledger.push({ at: (/* @__PURE__ */ new Date()).toISOString(), currency: key, amount: -value, type: "purchase", itemId: id });
  }
  student.inventory.push(id);
  if (item.parts) {
    for (const part of Object.values(item.parts)) if (!student.inventory.includes(part)) student.inventory.push(part);
  }
  audit(state, "purchase", { studentId: student.id, itemId: id });
}
function equip(student, id) {
  const item = getItem(id) || fail("\u5546\u54C1\u4E0D\u5B58\u5728", 404);
  if (!student.inventory.includes(id)) fail("\u5C1A\u672A\u62E5\u6709\u8BE5\u5546\u54C1", 403);
  if (item.gender !== "all" && item.gender !== student.gender) fail("\u6027\u522B\u4E0D\u5339\u914D");
  if (item.category === "outfit") {
    delete student.equipped.top;
    delete student.equipped.bottom;
    for (const [slot, partId] of Object.entries(item.parts || {})) if (slot !== "top" && slot !== "bottom" && student.inventory.includes(partId)) student.equipped[slot] = partId;
  }
  if (item.category === "top" || item.category === "bottom") {
    const previous = getItem(student.equipped.outfit);
    if (previous?.parts) {
      for (const [slot, partId] of Object.entries(previous.parts)) if ((slot === "top" || slot === "bottom") && student.inventory.includes(partId)) student.equipped[slot] = partId;
    }
    delete student.equipped.outfit;
  }
  student.equipped[item.category] = id;
}
function startMatch(state, game, players) {
  if (!Object.hasOwn(GAME_META, game) || !Array.isArray(players) || players.length !== 2 || players[0] === players[1]) fail("\u8BF7\u9009\u62E9\u4E0D\u540C\u7684\u4E24\u540D\u5B66\u751F\u53CA\u6709\u6548\u6E38\u620F");
  players.forEach((id) => getStudent(state, id));
  for (const m of Object.values(state.matches)) if (!m.result && !m.cancelled && Date.now() - m.startedAt < 30 * 6e4 && m.players.some((id) => players.includes(id))) fail("\u5B66\u751F\u6709\u8FDB\u884C\u4E2D\u7684\u6BD4\u8D5B\uFF0C\u8BF7\u5148\u7ED3\u675F\u6216\u53D6\u6D88", 409);
  const match = { id: randomUUID(), game, players, seed: crypto.getRandomValues(new Uint32Array(1))[0], startedAt: Date.now() };
  state.matches[match.id] = match;
  return match;
}
function gomokuWinner(proof) {
  if (!proof || !Array.isArray(proof.moves) || proof.moves.length < 5 || proof.moves.length > 225) fail("\u4E94\u5B50\u68CB\u9700\u8981\u6709\u6548\u843D\u5B50\u8BB0\u5F55");
  const grid = /* @__PURE__ */ new Map();
  let winner = null;
  proof.moves.forEach((move, index) => {
    if (winner !== null) fail("\u80DC\u8D1F\u5DF2\u5B9A\u540E\u4ECD\u6709\u843D\u5B50");
    let x = Array.isArray(move) ? move[0] : move.x, y = Array.isArray(move) ? move[1] : move.y;
    if (!Number.isInteger(x) || !Number.isInteger(y) || x < 0 || x >= 15 || y < 0 || y >= 15 || grid.has(`${x},${y}`)) fail("\u65E0\u6548\u843D\u5B50");
    const player = index % 2;
    grid.set(`${x},${y}`, player);
    for (const [dx, dy] of [[1, 0], [0, 1], [1, 1], [1, -1]]) {
      let count = 1;
      for (const sign of [-1, 1]) for (let n = 1; n <= 4; n++) {
        if (grid.get(`${x + dx * n * sign},${y + dy * n * sign}`) !== player) break;
        count++;
      }
      if (count >= 5) winner = player;
    }
  });
  if (winner === null && grid.size !== 225) fail("\u672A\u5B8C\u6210\u7684\u68CB\u5C40\u4E0D\u53D1\u5956\u52B1");
  return winner;
}
function settle(state, id, submission) {
  const match = Object.hasOwn(state.matches, id) && state.matches[id] || fail("\u6BD4\u8D5B\u4E0D\u5B58\u5728", 404);
  if (match.result) return match.result;
  if (match.cancelled || Date.now() - match.startedAt > 30 * 6e4) fail("\u6BD4\u8D5B\u5DF2\u53D6\u6D88\u6216\u8FC7\u671F", 409);
  const scores = submission.scores;
  if (!Array.isArray(scores) || scores.length !== 2) fail("\u9700\u8981\u4E24\u540D\u5B66\u751F\u7684\u6210\u7EE9");
  for (const s of scores) {
    if (typeof s.completed !== "boolean" || !Number.isInteger(s.score) || s.score < 0 || s.score > 1e5 || !Number.isFinite(s.elapsedMs) || s.elapsedMs < 1e3 || s.elapsedMs > 30 * 6e4 || !Number.isInteger(s.mistakes) || s.mistakes < 0 || s.mistakes > 1e3) fail("\u65E0\u6548\u6BD4\u8D5B\u6210\u7EE9");
  }
  if (!scores.every((s) => s.completed)) fail("\u4E2D\u9014\u9000\u51FA\u4E0D\u53D1\u5956\u52B1");
  let winner = null;
  if (match.game === "gomoku") winner = gomokuWinner(submission.proof);
  else if (match.game === "schulte") {
    if (scores.some((s) => s.score !== 36 || s.elapsedMs < 3e3)) fail("\u8212\u5C14\u7279\u5FC5\u987B\u5B8C\u621036\u4E2A\u6570\u5B57");
    if (submission.proof) {
      const clicks = submission.proof.clicks;
      if (!Array.isArray(clicks) || clicks.length !== 2 || !Number.isInteger(submission.proof.start) || submission.proof.start < 1 || submission.proof.start > 9999) fail("\u6570\u5B57\u8BB0\u5F55\u65E0\u6548");
      clicks.forEach((arr) => {
        if (!Array.isArray(arr) || arr.length !== 36 || arr.some((n, i) => n !== submission.proof.start + i)) fail("\u5FC5\u987B\u6309\u8FDE\u7EED\u987A\u5E8F\u5B8C\u6210\u6570\u5B57");
      });
    }
    const times = scores.map((s) => s.elapsedMs + s.mistakes * 2e3);
    winner = times[0] === times[1] ? null : times[0] < times[1] ? 0 : 1;
  } else {
    if (scores.some((s) => s.score > 1e3)) fail("\u5206\u6570\u8D85\u51FA\u8303\u56F4");
    const values = scores.map((s) => s.score);
    if (values[0] !== values[1]) winner = values[0] > values[1] ? 0 : 1;
    else {
      const times = scores.map((s) => s.elapsedMs + s.mistakes * 2e3);
      winner = times[0] === times[1] ? null : times[0] < times[1] ? 0 : 1;
    }
  }
  const rewards = match.players.map((studentId, i) => {
    const s = getStudent(state, studentId);
    const recordBonus = applyGamePerformance(s, match.game, scores[i], winner === i) ? 3 : 0;
    const amount = (winner === null ? 10 : winner === i ? 12 : 8) + recordBonus;
    s.wallet[match.game] += amount;
    const entry = { studentId, currency: match.game, amount, recordBonus };
    s.history.push({ matchId: id, game: match.game, ...scores[i], winner, winnerId: winner === null ? null : match.players[winner], reward: amount, at: (/* @__PURE__ */ new Date()).toISOString() });
    s.ledger.push({ ...entry, type: "match", matchId: id, at: (/* @__PURE__ */ new Date()).toISOString() });
    return entry;
  });
  const result = { id, winner, rewards, scores };
  match.result = result;
  match.finishedAt = Date.now();
  audit(state, "match-finish", { matchId: id });
  return result;
}
function validateBackup(input) {
  if (!input || input.schema !== 1 || !Array.isArray(input.students) || input.students.length < 1 || input.students.length > 100 || !input.settings) fail("\u5907\u4EFD\u683C\u5F0F\u9519\u8BEF");
  const fresh = initialState();
  fresh.students = input.students.map((s) => {
    if (typeof s.id !== "string" || s.id.length > 100 || typeof s.name !== "string" || !s.name.trim() || s.name.length > 30 || !["boy", "girl"].includes(s.gender) || !/^[a-f0-9]{32}:[a-f0-9]{64}$/.test(s.passwordHash)) fail("\u5907\u4EFD\u5B66\u751F\u683C\u5F0F\u9519\u8BEF");
    const n = newStudent(s.name, s.gender, 0, s.id);
    n.passwordHash = s.passwordHash;
    n.passwordSet = s.passwordSet !== false;
    for (const key of currencies2) {
      const amount = s.wallet?.[key];
      if (!Number.isSafeInteger(amount) || amount < 0 || amount > 1e9) fail("\u5907\u4EFD\u4F59\u989D\u65E0\u6548");
      n.wallet[key] = amount;
    }
    if (!Array.isArray(s.inventory) || s.inventory.some((id) => !getItem(id))) fail("\u5907\u4EFD\u7269\u54C1\u65E0\u6548");
    n.inventory = [...new Set(s.inventory)];
    expandOutfitInventory(n);
    n.equipped = {};
    for (const [slot, id] of Object.entries(s.equipped || {})) {
      const item = getItem(id);
      if (item?.category !== slot || !n.inventory.includes(id) || item.gender !== "all" && item.gender !== n.gender) fail("\u5907\u4EFD\u88C5\u5907\u65E0\u6548");
      n.equipped[slot] = id;
    }
    n.history = sanitizeHistory(s.history);
    n.ledger = sanitizeLedger(s.ledger);
    n.stats = sanitizeStats(s.stats);
    recomputeStats(n);
    return n;
  });
  if (new Set(fresh.students.map((s) => s.id)).size !== fresh.students.length) fail("\u5B66\u751F\u7F16\u53F7\u91CD\u590D");
  fresh.settings = validateSettings(input.settings);
  fresh.records = Array.isArray(input.records) ? structuredClone(input.records) : [];
  fresh.matches = {};
  return fresh;
}
function validateSettings(b) {
  const latitude = Number(b.latitude), longitude = Number(b.longitude), weatherIntensity = Number(b.weatherIntensity);
  if (!Number.isFinite(latitude) || latitude < -90 || latitude > 90 || !Number.isFinite(longitude) || longitude < -180 || longitude > 180 || !Number.isFinite(weatherIntensity) || weatherIntensity < 0 || weatherIntensity > 1 || !["auto", "sunny", "cloudy", "overcast", "rain", "thunderstorm", "snow", "fog", "haze", "after-rain"].includes(b.weather)) fail("\u5929\u6C14\u6216\u4F4D\u7F6E\u8BBE\u7F6E\u65E0\u6548");
  return { latitude, longitude, weather: b.weather, weatherIntensity };
}
function sanitizeHistory(value) {
  if (!Array.isArray(value)) fail("\u5907\u4EFD\u6218\u7EE9\u683C\u5F0F\u9519\u8BEF");
  return value.map((h) => {
    if (!h || !Object.hasOwn(GAME_META, h.game) || typeof h.matchId !== "string" || !Number.isFinite(h.score) || !Number.isFinite(h.elapsedMs) || !Number.isInteger(h.mistakes) || typeof h.at !== "string") fail("\u5907\u4EFD\u6218\u7EE9\u683C\u5F0F\u9519\u8BEF");
    return { matchId: h.matchId, game: h.game, score: h.score, elapsedMs: h.elapsedMs, mistakes: h.mistakes, completed: h.completed === true, winner: h.winner === 0 ? 0 : h.winner === 1 ? 1 : null, winnerId: typeof h.winnerId === "string" ? h.winnerId : null, reward: Number.isSafeInteger(h.reward) ? h.reward : 0, at: h.at };
  });
}
function sanitizeLedger(value) {
  if (!Array.isArray(value)) fail("\u5907\u4EFD\u6D41\u6C34\u683C\u5F0F\u9519\u8BEF");
  return value.map((h) => {
    if (!h || !currencies2.includes(h.currency) || !Number.isSafeInteger(h.amount) || Math.abs(h.amount) > 1e9 || typeof h.type !== "string" || typeof h.at !== "string") fail("\u5907\u4EFD\u6D41\u6C34\u683C\u5F0F\u9519\u8BEF");
    return { currency: h.currency, amount: h.amount, type: h.type.slice(0, 30), at: h.at, reason: typeof h.reason === "string" ? h.reason.slice(0, 200) : void 0, matchId: typeof h.matchId === "string" ? h.matchId : void 0, itemId: typeof h.itemId === "string" ? h.itemId : void 0 };
  });
}
function sanitizeStats(value) {
  const stats = {};
  if (!value || typeof value !== "object") fail("\u5907\u4EFD\u7EDF\u8BA1\u683C\u5F0F\u9519\u8BEF");
  for (const [key, v] of Object.entries(value)) {
    if (!currencies2.includes(key) || !v || !Number.isInteger(v.played) || !Number.isInteger(v.wins) || v.played < 0 || v.wins < 0 || v.wins > v.played || !Number.isFinite(v.best)) fail("\u5907\u4EFD\u7EDF\u8BA1\u683C\u5F0F\u9519\u8BEF");
    stats[key] = { played: v.played, wins: v.wins, best: v.best };
  }
  return stats;
}
function expandOutfitInventory(student) {
  for (const id of [...student.inventory]) for (const partId of Object.values(getItem(id)?.parts || {})) if (!student.inventory.includes(partId)) student.inventory.push(partId);
}
function chinaDay(date = /* @__PURE__ */ new Date()) {
  return new Date(date.getTime() + 8 * 36e5).toISOString().slice(0, 10);
}
function applyGamePerformance(student, game, performance, won) {
  const old = student.stats[game];
  const time = performance.elapsedMs + performance.mistakes * 2e3;
  const score = performance.score;
  const byTime = game === "schulte";
  const breakTies = game === "memory" || game === "logic";
  const oldScore = old?.bestScore ?? old?.best;
  const oldTime = old?.bestTime ?? (byTime ? -old?.best : Infinity);
  const improved = !old || (byTime ? time < oldTime : score > oldScore || breakTies && score === oldScore && time < oldTime);
  const bestScore = improved ? score : oldScore, bestTime = improved ? time : oldTime;
  student.stats[game] = { played: (old?.played || 0) + 1, wins: (old?.wins || 0) + (won ? 1 : 0), best: byTime ? -bestTime : bestScore, bestScore, bestTime: Number.isFinite(bestTime) ? bestTime : time };
  return improved;
}
function recomputeStats(student) {
  student.stats = {};
  const skip=new Set();
  for(const game of currencies2){
    const c=student.corrections?.[game];
    if(!c) continue;
    if(c.base) student.stats[game]={...c.base};
    for(const id of c.ids) skip.add(id);
  }
  for (const h of student.history) if(!skip.has(h.matchId)) applyGamePerformance(student, h.game, h, h.winnerId === student.id);
}

// server/browser-api.mjs
var randomUUID2 = () => crypto.randomUUID();
function validatePassword(value) {
  if (typeof value !== "string" || value.length < 6 || value.length > 128) fail("\u5BC6\u7801\u957F\u5EA6\u5E94\u4E3A6\u81F3128\u4F4D");
}
function archive(state, reason, studentId) {
  const { archives, ...snapshot } = state;
  state.archives.push({ id: randomUUID2(), at: (/* @__PURE__ */ new Date()).toISOString(), reason, studentId, snapshot: structuredClone(snapshot) });
  if (state.archives.length > 30) state.archives.shift();
}
function run(state, route, b, auth, setAuth, teacherHash2) {
  if (!b) {
    if (route === "/api/bootstrap") return { settings: state.settings, students: state.students.map(publicStudent), catalog: CATALOG, games: GAME_META, slots: SLOT_LABELS, version: state.version, storage: "browser", weatherSeed: Number(chinaDay().replaceAll("-", "")) };
    if (route === "/api/me" && auth?.role === "student") return { student: fullStudent(getStudent(state, auth.id)) };
    if (auth?.role === "teacher" && route === "/api/teacher/backup") return { ...structuredClone(state), room: window.room };
    if (auth?.role === "teacher" && route === "/api/teacher/state") return { undoId:state.lastEdit?.id, students: state.students.map(x=>({...fullStudent(x),isTeacher:publicStudent(x).isTeacher})), settings: state.settings, records: state.records, matches: Object.values(state.matches), version: state.version, storage: "browser" };
    fail("\u8BF7\u5148\u767B\u5F55", 401);
  }
  const teacher = () => {
    if (!auth) fail("\u8BF7\u5148\u767B\u5F55", 401);
    if (auth.role !== "teacher") fail("\u9700\u8981\u6559\u5E08\u6743\u9650", 403);
  }, student = () => {
    if (!auth) fail("\u8BF7\u5148\u767B\u5F55", 401);
    if (auth.role !== "student") fail("\u9700\u8981\u5B66\u751F\u6743\u9650", 403);
    return getStudent(state, auth.id);
  };
  if (route === "/api/account/setup") {
    const s = getStudent(state, b.studentId);
    if (s.passwordSet !== false) fail("\u8BE5\u8D26\u53F7\u5DF2\u8BBE\u7F6E\u5BC6\u7801", 409);
    validatePassword(b.password);
    if (b.password !== b.confirm || !["boy", "girl"].includes(b.gender)) fail("\u8BF7\u786E\u8BA4\u6027\u522B\u548C\u5BC6\u7801");
    s.passwordHash = hashPassword(b.password);
    s.passwordSet = true;
    if(s.gender!==b.gender || !s.inventory.length) changeGender(s,b.gender);
    s.epoch = randomUUID2();
    setAuth({ role: "student", id: s.id, epoch: state.epoch, studentEpoch: s.epoch });
    return { student: fullStudent(s) };
  }
  if (route === "/api/account/password") {
    const s = student();
    if (!checkPassword(b.oldPassword, s.passwordHash)) fail("\u539F\u5BC6\u7801\u9519\u8BEF", 403);
    validatePassword(b.newPassword);
    if (b.newPassword !== b.confirm) fail("\u4E24\u6B21\u5BC6\u7801\u4E0D\u4E00\u81F4");
    s.passwordHash = hashPassword(b.newPassword);
    s.passwordSet = true;
    s.epoch = randomUUID2();
    setAuth({ role: "student", id: s.id, epoch: state.epoch, studentEpoch: s.epoch });
    return { student: fullStudent(s) };
  }
  if (route === "/api/login") {
    const s = state.students.find((x) => x.id === b.studentId);
    if (!s || !checkPassword(b.password, s.passwordHash)) fail("\u8D26\u53F7\u6216\u5BC6\u7801\u9519\u8BEF", 401);
    setAuth({ role: "student", id: s.id, epoch: state.epoch, studentEpoch: s.epoch });
    return { student: fullStudent(s) };
  }
  if (route === "/api/teacher/login") {
    if (typeof b.password !== "string" || !checkPassword(b.password, teacherHash2)) fail("\u6559\u5E08\u5BC6\u7801\u9519\u8BEF", 401);
    setAuth({ role: "teacher", epoch: state.epoch });
    return { ok: true };
  }
  if (route === "/api/logout") {
    setAuth(null);
    return { ok: true };
  }
  if (route === "/api/shop/buy") {
    const s = student();
    purchase(state, s, b.itemId);
    return { student: fullStudent(s) };
  }
  if (route === "/api/equip") {
    const s = student();
    equip(s, b.itemId);
    audit(state, "equip", { studentId: s.id, itemId: b.itemId });
    return { student: fullStudent(s) };
  }
  if (route === "/api/unequip") {
    const s = student();
    if (!Object.hasOwn(SLOT_LABELS, b.slot)) fail("\u88C5\u5907\u4F4D\u7F6E\u65E0\u6548");
    delete s.equipped[b.slot];
    audit(state, "unequip", { studentId: s.id, slot: b.slot });
    return { student: fullStudent(s) };
  }
  if (route === "/api/matches/start") return { match: startMatch(state, b.game, b.players) };
  const matchPath = route.match(/^\/api\/matches\/([^/]+)\/(finish|cancel)$/);
  if (matchPath) {
    const m = Object.hasOwn(state.matches, matchPath[1]) && state.matches[matchPath[1]] || fail("\u6BD4\u8D5B\u4E0D\u5B58\u5728", 404);
    if (matchPath[2] === "cancel") {
      if (m.result) fail("\u6BD4\u8D5B\u5DF2\u7ED3\u7B97", 409);
      m.cancelled = true;
      return { ok: true };
    }
    const result = settle(state, m.id, b);
    return { result, students: m.players.map((id) => publicStudent(getStudent(state, id))) };
  }
  if (route.startsWith("/api/teacher/")) {
    teacher();
    if (route === "/api/teacher/edit") {
      const s = getStudent(state,b.studentId);
      if (b.version !== state.version) fail("数据已更新，请重新打开学生账号页",409);
      if (b.action === "undo") {
        const u=state.lastEdit;
        if (!u || u.id!==s.id || u.version!==state.version) fail("无法撤销，请检查最新数据");
        state.students[state.students.indexOf(s)]={...u.before,epoch:randomUUID2()};
        for(const id of u.cancelled) if(state.matches[id]) state.matches[id].cancelled=false;
        audit(state,"undo-edit",{studentId:s.id});
        return {ok:true};
      }
      const before=structuredClone(s), cancelled=[];
      let note="";
      switch(b.action){
        case "profile": {
          const name=typeof b.name==="string"?b.name.trim():"";
          if(!name || name.length>30 || /[,，\r\n\t]/.test(name) || !["boy","girl"].includes(b.gender)) fail("请检查姓名和性别");
          if(state.students.some(x=>x.id!==s.id && x.name===name)) fail("姓名重复，请增加区分标记");
          s.name=name;
          if(s.gender!==b.gender) changeGender(s,b.gender);
          break;
        }
        case "password":
          validatePassword(b.password);
          s.passwordHash=hashPassword(b.password);
          s.passwordSet=true;
          break;
        case "unlock":
          s.passwordHash=newStudent(s.name,s.gender).passwordHash;
          s.passwordSet=false;
          break;
        case "wallet":
          if(typeof b.reason!=="string" || !b.reason.trim() || b.reason.length>100) fail("请填写调整原因");
          for(const currency of currencies2){
            const amount=b.wallet?.[currency];
            if(!Number.isSafeInteger(amount)||amount<0||amount>1e9) fail("余额应为 0 到 10 亿的整数");
            const delta=amount-s.wallet[currency];
            if(delta) s.ledger.push({at:new Date().toISOString(),type:"adjust",currency,amount:delta,reason:b.reason.trim()});
            s.wallet[currency]=amount;
          }
          note=b.reason.trim();
          break;
        case "stats": {
          const {game,played,wins,score,time}=b;
          if(!currencies2.includes(game)||![played,wins,score,time].every(x=>Number.isSafeInteger(x)&&x>=0&&x<=1e9)||wins>played||(!played&&(time||score))||(played&&game==="schulte"&&!time)) fail("检查场次、胜场和纪录，舒尔特用时须大于零");
          if(played) s.stats[game]={played,wins,best:game==="schulte"?-time:score,bestScore:score,bestTime:time};
          else delete s.stats[game];
          s.corrections??={};
          s.corrections[game]={base:s.stats[game]||null,ids:s.history.filter(h=>h.game===game).map(h=>h.matchId)};
          note=GAME_META[game].name;
          break;
        }
        case "give":
        case "take":{
          const item=getItem(b.itemId);
          if(!item) fail("商品不存在");
          note=item.name;
          if(b.action==="give"){
            if(!["all",s.gender].includes(item.gender)||s.inventory.includes(item.id)) fail("无法赠送此物品");
            s.inventory.push(item.id);
            expandOutfitInventory(s);
          } else {
            if(!s.inventory.includes(item.id)) fail("尚未拥有");
            if(s.inventory.some(id=>Object.values(getItem(id)?.parts||{}).includes(item.id))) fail("请先移除包含该单品的套装");
            s.inventory=s.inventory.filter(id=>id!==item.id);
            for(const [slot,id] of Object.entries(s.equipped)) if(id===item.id) delete s.equipped[slot];
          }
          break;
        }
        case "reset":
          if(b.confirmation!==s.name) fail("姓名不符");
          archive(state,"reset",s.id);
          state.students[state.students.indexOf(s)]=newStudent(s.name,s.gender,state.students.indexOf(s),s.id);
          for(const m of Object.values(state.matches)) if(m.players.includes(s.id)&&!m.result&&!m.cancelled){cancelled.push(m.id);m.cancelled=true}
          break;
        default: fail("未知操作");
      }
      s.epoch=randomUUID2();
      audit(state,"student-edit",{studentId:s.id,action:b.action,note});
      state.lastEdit={id:s.id,version:state.version,before,cancelled};
      return {ok:true};
    }
    if (route === "/api/teacher/roster") {
      if (!Array.isArray(b.students) || b.students.length < 1 || b.students.length > 100) fail("\u540D\u5355\u5E94\u4E3A1\u81F3100\u4EBA");
      const seen = /* @__PURE__ */ new Set();
      const students = b.students.map((x) => {
        if (typeof x.name !== "string" || !x.name.trim() || x.name.trim().length > 30 || !["boy", "girl"].includes(x.gender)) fail("\u59D3\u540D\u6216\u6027\u522B\u65E0\u6548");
        const existing = x.id ? state.students.find((s2) => s2.id === x.id) : null;
        if (x.id && !existing) fail("\u5B66\u751F\u7F16\u53F7\u4E0D\u5B58\u5728");
        const s = existing ? structuredClone(existing) : newStudent(x.name.trim(), x.gender);
        if (seen.has(s.id)) fail("\u5B66\u751F\u7F16\u53F7\u91CD\u590D");
        seen.add(s.id);
        s.name = x.name.trim();
        if(s.gender!==x.gender) changeGender(s,x.gender);
        if (x.password !== void 0) {
          validatePassword(x.password);
          s.passwordHash = hashPassword(x.password);
          s.passwordSet = true;
          s.epoch = randomUUID2();
        }
        for (const [slot, id] of Object.entries(s.equipped)) {
          const item = CATALOG.find((x2) => x2.id === id);
          if (item?.gender !== "all" && item?.gender !== s.gender) delete s.equipped[slot];
        }
        return s;
      });
      archive(state, "roster");
      state.students = students;
      state.matches = {};
      audit(state, "roster", { count: students.length });
      return { students: students.map(fullStudent) };
    }
    if (route === "/api/teacher/password") {
      const s = getStudent(state, b.studentId);
      validatePassword(b.password);
      s.passwordHash = hashPassword(b.password);
      s.passwordSet = true;
      s.epoch = randomUUID2();
      audit(state, "password", { studentId: s.id });
      return { ok: true };
    }
    if (route === "/api/teacher/reset") {
      const s = getStudent(state, b.studentId);
      if (b.confirmation !== s.name) fail("\u8BF7\u8F93\u5165\u5B66\u751F\u59D3\u540D\u786E\u8BA4\u91CD\u7F6E");
      archive(state, "reset", s.id);
      const index = state.students.indexOf(s);
      state.students[index] = newStudent(s.name, s.gender, index, s.id);
      for (const m of Object.values(state.matches)) if (m.players.includes(s.id) && !m.result) m.cancelled = true;
      audit(state, "reset", { studentId: s.id });
      return { student: fullStudent(state.students[index]) };
    }
    if (route === "/api/teacher/settings") {
      state.settings = validateSettings(b);
      audit(state, "settings", {});
      return { settings: state.settings };
    }
    if (route === "/api/teacher/grant") {
      if (!Number.isSafeInteger(b.amount) || b.amount < 1 || b.amount > 1e4 || !["all", ...currencies2].includes(b.currency) || typeof b.reason !== "string" || !b.reason.trim() || b.reason.length > 200) fail("\u8BF7\u586B\u51991\u81F310000\u7684\u6574\u6570\u3001\u4EE3\u5E01\u79CD\u7C7B\u4E0E\u53D1\u653E\u539F\u56E0");
      const targets = b.studentId === "all" ? state.students.filter(x=>!publicStudent(x).isTeacher) : [getStudent(state, b.studentId)], keys = b.currency === "all" ? currencies2 : [b.currency];
      for (const s of targets) for (const currency of keys) {
        if (s.wallet[currency] + b.amount > 1e9) fail("\u4F59\u989D\u8D85\u8FC7\u4E0A\u9650");
        s.wallet[currency] += b.amount;
        s.ledger.push({ type: "grant", currency, amount: b.amount, reason: b.reason, at: (/* @__PURE__ */ new Date()).toISOString() });
      }
      audit(state, "grant", { studentId: b.studentId, currency: b.currency, amount: b.amount, reason: b.reason });
      return { students: targets.map(fullStudent) };
    }
    if (route === "/api/teacher/void-match") {
      const m = state.matches[b.matchId];
      if (!m?.result) fail("\u627E\u4E0D\u5230\u5DF2\u7ED3\u7B97\u6BD4\u8D5B", 404);
      if (m.voided) fail("\u8BE5\u6BD4\u8D5B\u5DF2\u64A4\u9500", 409);
      for (const r of m.result.rewards) {
        const s = state.students.find((x) => x.id === r.studentId);
        if (!s) fail("\u53C2\u8D5B\u8D26\u53F7\u5DF2\u79FB\u9664\uFF0C\u65E0\u6CD5\u5B89\u5168\u64A4\u9500", 409);
        if (!s.history.some((h) => h.matchId === m.id)) fail("\u53C2\u8D5B\u8D26\u53F7\u5DF2\u91CD\u7F6E\uFF0C\u4E0D\u80FD\u4ECE\u65B0\u8D26\u6237\u6263\u56DE\u65E7\u5956\u52B1", 409);
        if(s.corrections?.[m.game]?.ids.includes(m.id)) fail("这场比赛已计入教师校正，不能重复扣除");
        if (s.wallet[r.currency] < r.amount) fail("\u5956\u52B1\u5DF2\u6D88\u8D39\uFF0C\u4F59\u989D\u4E0D\u8DB3\u4EE5\u64A4\u9500", 409);
      }
      for (const r of m.result.rewards) {
        const s = getStudent(state, r.studentId);
        s.wallet[r.currency] -= r.amount;
        s.ledger.push({ type: "void-match", matchId: m.id, currency: r.currency, amount: -r.amount, at: (/* @__PURE__ */ new Date()).toISOString() });
        s.history = s.history.filter((x) => x.matchId !== m.id);
        recomputeStats(s);
      }
      m.voided = true;
      audit(state, "void-match", { matchId: m.id });
      return { ok: true };
    }
    if (route === "/api/teacher/restore") {
      if (b.confirmation !== "\u6062\u590D\u73ED\u7EA7\u6570\u636E") fail("\u8BF7\u8F93\u5165\u6062\u590D\u73ED\u7EA7\u6570\u636E\u786E\u8BA4");
      validateBackup(b.backup);
      if ((b.backup?.room || "") !== window.room) fail("备份所属班级不匹配，旧版备份请在原班级恢复");
      const imported = structuredClone(b.backup);
      imported.epoch = randomUUID2();
      archive(state, "restore");
      const archives = state.archives;
      Object.keys(state).forEach((k) => delete state[k]);
      Object.assign(state, imported, { archives: [...imported.archives || [], ...archives].slice(-30) });
      audit(state, "restore", {});
      return { ok: true };
    }
  }
  fail("\u63A5\u53E3\u4E0D\u5B58\u5728", 404);
}

// server/local-entry.mjs
var teacherHash = "4a680582d2decfe3106aacc179e4cbf0:5a660edc9684e6237d156546a00eb5ee5f90606e9da74291af31728c3de16fbe";
var database = new Promise((resolve, reject) => {
  const req = indexedDB.open("campus-town-classroom" + (window.room ? "-" + window.room : ""), 1);
  req.onupgradeneeded = () => req.result.createObjectStore("class");
  req.onsuccess = () => resolve(req.result);
  req.onerror = () => reject(req.error);
});
async function localApi(path, body) {
  const db = await database;
  return new Promise((resolve, reject) => {
    const tx = db.transaction("class", "readwrite"), table = tx.objectStore("class"), get = table.get("state");
    let result, nextAuth;
    get.onsuccess = () => {
      try {
        const state = get.result || classroomState();
        let auth = JSON.parse(sessionStorage.getItem("campusLocalAuth" + window.room) || "null");
        if (auth?.epoch !== state.epoch || auth?.role === "student" && auth.studentEpoch !== state.students.find((s) => s.id === auth.id)?.epoch) auth = null;
        const priorVersion=state.version;
        result = run(state, "/api" + path, body, auth, (v) => nextAuth = v, teacherHash);
        if(body!==void 0 && priorVersion===state.version && !["/login","/logout","/teacher/login"].includes(path)) {delete state.lastEdit;state.version++}
        if (body !== void 0 || !get.result) table.put(state, "state");
      } catch (e) {
        tx.abort();
        reject(e);
      }
    };
    tx.oncomplete = () => {
      if (nextAuth !== void 0) sessionStorage.setItem("campusLocalAuth" + window.room, JSON.stringify(nextAuth));
      resolve(result);
    };
    tx.onabort = () => reject(tx.error || Error("\u672C\u5730\u5B58\u6863\u672A\u80FD\u4FDD\u5B58"));
    tx.onerror = () => reject(tx.error);
  });
}
export {
  localApi
};
/*! Bundled license information:

@noble/hashes/esm/utils.js:
  (*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) *)
*/
function classroomState() {
  const state = initialState();
  if (!window.room) return state;
  if (!window.roster) throw Error("请重新载入本班名单");
  const teachers = state.students.slice(-3);
  state.students = window.roster.map((name, i) =>
    newStudent(name, i % 2 ? "girl" : "boy", i, window.room + "-" + (i + 1))
  ).concat(teachers);
  return state;
}

export async function hasSave() {
  const db = await database;
  return new Promise((resolve, reject) => {
    const request = db.transaction("class").objectStore("class").count("state");
    request.onsuccess = () => resolve(request.result > 0);
    request.onerror = () => reject(request.error);
  });
}
