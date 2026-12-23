/* Lưu sẵn toàn bộ trang và dữ liệu để dùng không cần mạng */
const VER = "han-526930fe29", FILES = ["./", "fonts/LICENSE.txt", "fonts/files/be-vietnam-pro-latin-400-normal.woff2", "fonts/files/be-vietnam-pro-latin-500-normal.woff2", "fonts/files/be-vietnam-pro-latin-600-normal.woff2", "fonts/files/be-vietnam-pro-latin-700-normal.woff2", "fonts/files/be-vietnam-pro-latin-ext-400-normal.woff2", "fonts/files/be-vietnam-pro-latin-ext-500-normal.woff2", "fonts/files/be-vietnam-pro-latin-ext-600-normal.woff2", "fonts/files/be-vietnam-pro-latin-ext-700-normal.woff2", "fonts/files/be-vietnam-pro-vietnamese-400-normal.woff2", "fonts/files/be-vietnam-pro-vietnamese-500-normal.woff2", "fonts/files/be-vietnam-pro-vietnamese-600-normal.woff2", "fonts/files/be-vietnam-pro-vietnamese-700-normal.woff2", "fonts/files/noto-sans-kr-0-400-normal.woff2", "fonts/files/noto-sans-kr-0-700-normal.woff2", "fonts/files/noto-sans-kr-1-400-normal.woff2", "fonts/files/noto-sans-kr-1-700-normal.woff2", "fonts/files/noto-sans-kr-10-400-normal.woff2", "fonts/files/noto-sans-kr-10-700-normal.woff2", "fonts/files/noto-sans-kr-100-400-normal.woff2", "fonts/files/noto-sans-kr-100-700-normal.woff2", "fonts/files/noto-sans-kr-101-400-normal.woff2", "fonts/files/noto-sans-kr-101-700-normal.woff2", "fonts/files/noto-sans-kr-102-400-normal.woff2", "fonts/files/noto-sans-kr-102-700-normal.woff2", "fonts/files/noto-sans-kr-103-400-normal.woff2", "fonts/files/noto-sans-kr-103-700-normal.woff2", "fonts/files/noto-sans-kr-104-400-normal.woff2", "fonts/files/noto-sans-kr-104-700-normal.woff2", "fonts/files/noto-sans-kr-105-400-normal.woff2", "fonts/files/noto-sans-kr-105-700-normal.woff2", "fonts/files/noto-sans-kr-106-400-normal.woff2", "fonts/files/noto-sans-kr-106-700-normal.woff2", "fonts/files/noto-sans-kr-107-400-normal.woff2", "fonts/files/noto-sans-kr-107-700-normal.woff2", "fonts/files/noto-sans-kr-108-400-normal.woff2", "fonts/files/noto-sans-kr-108-700-normal.woff2", "fonts/files/noto-sans-kr-109-400-normal.woff2", "fonts/files/noto-sans-kr-109-700-normal.woff2", "fonts/files/noto-sans-kr-11-400-normal.woff2", "fonts/files/noto-sans-kr-11-700-normal.woff2", "fonts/files/noto-sans-kr-110-400-normal.woff2", "fonts/files/noto-sans-kr-110-700-normal.woff2", "fonts/files/noto-sans-kr-111-400-normal.woff2", "fonts/files/noto-sans-kr-111-700-normal.woff2", "fonts/files/noto-sans-kr-112-400-normal.woff2", "fonts/files/noto-sans-kr-112-700-normal.woff2", "fonts/files/noto-sans-kr-113-400-normal.woff2", "fonts/files/noto-sans-kr-113-700-normal.woff2", "fonts/files/noto-sans-kr-114-400-normal.woff2", "fonts/files/noto-sans-kr-114-700-normal.woff2", "fonts/files/noto-sans-kr-115-400-normal.woff2", "fonts/files/noto-sans-kr-115-700-normal.woff2", "fonts/files/noto-sans-kr-116-400-normal.woff2", "fonts/files/noto-sans-kr-116-700-normal.woff2", "fonts/files/noto-sans-kr-117-400-normal.woff2", "fonts/files/noto-sans-kr-117-700-normal.woff2", "fonts/files/noto-sans-kr-118-400-normal.woff2", "fonts/files/noto-sans-kr-118-700-normal.woff2", "fonts/files/noto-sans-kr-119-400-normal.woff2", "fonts/files/noto-sans-kr-119-700-normal.woff2", "fonts/files/noto-sans-kr-12-400-normal.woff2", "fonts/files/noto-sans-kr-12-700-normal.woff2", "fonts/files/noto-sans-kr-13-400-normal.woff2", "fonts/files/noto-sans-kr-13-700-normal.woff2", "fonts/files/noto-sans-kr-14-400-normal.woff2", "fonts/files/noto-sans-kr-14-700-normal.woff2", "fonts/files/noto-sans-kr-15-400-normal.woff2", "fonts/files/noto-sans-kr-15-700-normal.woff2", "fonts/files/noto-sans-kr-16-400-normal.woff2", "fonts/files/noto-sans-kr-16-700-normal.woff2", "fonts/files/noto-sans-kr-17-400-normal.woff2", "fonts/files/noto-sans-kr-17-700-normal.woff2", "fonts/files/noto-sans-kr-18-400-normal.woff2", "fonts/files/noto-sans-kr-18-700-normal.woff2", "fonts/files/noto-sans-kr-19-400-normal.woff2", "fonts/files/noto-sans-kr-19-700-normal.woff2", "fonts/files/noto-sans-kr-2-400-normal.woff2", "fonts/files/noto-sans-kr-2-700-normal.woff2", "fonts/files/noto-sans-kr-20-400-normal.woff2", "fonts/files/noto-sans-kr-20-700-normal.woff2", "fonts/files/noto-sans-kr-21-400-normal.woff2", "fonts/files/noto-sans-kr-21-700-normal.woff2", "fonts/files/noto-sans-kr-22-400-normal.woff2", "fonts/files/noto-sans-kr-22-700-normal.woff2", "fonts/files/noto-sans-kr-23-400-normal.woff2", "fonts/files/noto-sans-kr-23-700-normal.woff2", "fonts/files/noto-sans-kr-24-400-normal.woff2", "fonts/files/noto-sans-kr-24-700-normal.woff2", "fonts/files/noto-sans-kr-25-400-normal.woff2", "fonts/files/noto-sans-kr-25-700-normal.woff2", "fonts/files/noto-sans-kr-26-400-normal.woff2", "fonts/files/noto-sans-kr-26-700-normal.woff2", "fonts/files/noto-sans-kr-27-400-normal.woff2", "fonts/files/noto-sans-kr-27-700-normal.woff2", "fonts/files/noto-sans-kr-28-400-normal.woff2", "fonts/files/noto-sans-kr-28-700-normal.woff2", "fonts/files/noto-sans-kr-29-400-normal.woff2", "fonts/files/noto-sans-kr-29-700-normal.woff2", "fonts/files/noto-sans-kr-3-400-normal.woff2", "fonts/files/noto-sans-kr-3-700-normal.woff2", "fonts/files/noto-sans-kr-30-400-normal.woff2", "fonts/files/noto-sans-kr-30-700-normal.woff2", "fonts/files/noto-sans-kr-31-400-normal.woff2", "fonts/files/noto-sans-kr-31-700-normal.woff2", "fonts/files/noto-sans-kr-32-400-normal.woff2", "fonts/files/noto-sans-kr-32-700-normal.woff2", "fonts/files/noto-sans-kr-33-400-normal.woff2", "fonts/files/noto-sans-kr-33-700-normal.woff2", "fonts/files/noto-sans-kr-34-400-normal.woff2", "fonts/files/noto-sans-kr-34-700-normal.woff2", "fonts/files/noto-sans-kr-35-400-normal.woff2", "fonts/files/noto-sans-kr-35-700-normal.woff2", "fonts/files/noto-sans-kr-36-400-normal.woff2", "fonts/files/noto-sans-kr-36-700-normal.woff2", "fonts/files/noto-sans-kr-37-400-normal.woff2", "fonts/files/noto-sans-kr-37-700-normal.woff2", "fonts/files/noto-sans-kr-38-400-normal.woff2", "fonts/files/noto-sans-kr-38-700-normal.woff2", "fonts/files/noto-sans-kr-39-400-normal.woff2", "fonts/files/noto-sans-kr-39-700-normal.woff2", "fonts/files/noto-sans-kr-4-400-normal.woff2", "fonts/files/noto-sans-kr-4-700-normal.woff2", "fonts/files/noto-sans-kr-40-400-normal.woff2", "fonts/files/noto-sans-kr-40-700-normal.woff2", "fonts/files/noto-sans-kr-41-400-normal.woff2", "fonts/files/noto-sans-kr-41-700-normal.woff2", "fonts/files/noto-sans-kr-42-400-normal.woff2", "fonts/files/noto-sans-kr-42-700-normal.woff2", "fonts/files/noto-sans-kr-43-400-normal.woff2", "fonts/files/noto-sans-kr-43-700-normal.woff2", "fonts/files/noto-sans-kr-44-400-normal.woff2", "fonts/files/noto-sans-kr-44-700-normal.woff2", "fonts/files/noto-sans-kr-45-400-normal.woff2", "fonts/files/noto-sans-kr-45-700-normal.woff2", "fonts/files/noto-sans-kr-46-400-normal.woff2", "fonts/files/noto-sans-kr-46-700-normal.woff2", "fonts/files/noto-sans-kr-47-400-normal.woff2", "fonts/files/noto-sans-kr-47-700-normal.woff2", "fonts/files/noto-sans-kr-48-400-normal.woff2", "fonts/files/noto-sans-kr-48-700-normal.woff2", "fonts/files/noto-sans-kr-49-400-normal.woff2", "fonts/files/noto-sans-kr-49-700-normal.woff2", "fonts/files/noto-sans-kr-5-400-normal.woff2", "fonts/files/noto-sans-kr-5-700-normal.woff2", "fonts/files/noto-sans-kr-50-400-normal.woff2", "fonts/files/noto-sans-kr-50-700-normal.woff2", "fonts/files/noto-sans-kr-51-400-normal.woff2", "fonts/files/noto-sans-kr-51-700-normal.woff2", "fonts/files/noto-sans-kr-52-400-normal.woff2", "fonts/files/noto-sans-kr-52-700-normal.woff2", "fonts/files/noto-sans-kr-53-400-normal.woff2", "fonts/files/noto-sans-kr-53-700-normal.woff2", "fonts/files/noto-sans-kr-54-400-normal.woff2", "fonts/files/noto-sans-kr-54-700-normal.woff2", "fonts/files/noto-sans-kr-55-400-normal.woff2", "fonts/files/noto-sans-kr-55-700-normal.woff2", "fonts/files/noto-sans-kr-56-400-normal.woff2", "fonts/files/noto-sans-kr-56-700-normal.woff2", "fonts/files/noto-sans-kr-57-400-normal.woff2", "fonts/files/noto-sans-kr-57-700-normal.woff2", "fonts/files/noto-sans-kr-58-400-normal.woff2", "fonts/files/noto-sans-kr-58-700-normal.woff2", "fonts/files/noto-sans-kr-59-400-normal.woff2", "fonts/files/noto-sans-kr-59-700-normal.woff2", "fonts/files/noto-sans-kr-6-400-normal.woff2", "fonts/files/noto-sans-kr-6-700-normal.woff2", "fonts/files/noto-sans-kr-60-400-normal.woff2", "fonts/files/noto-sans-kr-60-700-normal.woff2", "fonts/files/noto-sans-kr-61-400-normal.woff2", "fonts/files/noto-sans-kr-61-700-normal.woff2", "fonts/files/noto-sans-kr-62-400-normal.woff2", "fonts/files/noto-sans-kr-62-700-normal.woff2", "fonts/files/noto-sans-kr-63-400-normal.woff2", "fonts/files/noto-sans-kr-63-700-normal.woff2", "fonts/files/noto-sans-kr-64-400-normal.woff2", "fonts/files/noto-sans-kr-64-700-normal.woff2", "fonts/files/noto-sans-kr-65-400-normal.woff2", "fonts/files/noto-sans-kr-65-700-normal.woff2", "fonts/files/noto-sans-kr-66-400-normal.woff2", "fonts/files/noto-sans-kr-66-700-normal.woff2", "fonts/files/noto-sans-kr-67-400-normal.woff2", "fonts/files/noto-sans-kr-67-700-normal.woff2", "fonts/files/noto-sans-kr-68-400-normal.woff2", "fonts/files/noto-sans-kr-68-700-normal.woff2", "fonts/files/noto-sans-kr-69-400-normal.woff2", "fonts/files/noto-sans-kr-69-700-normal.woff2", "fonts/files/noto-sans-kr-7-400-normal.woff2", "fonts/files/noto-sans-kr-7-700-normal.woff2", "fonts/files/noto-sans-kr-70-400-normal.woff2", "fonts/files/noto-sans-kr-70-700-normal.woff2", "fonts/files/noto-sans-kr-71-400-normal.woff2", "fonts/files/noto-sans-kr-71-700-normal.woff2", "fonts/files/noto-sans-kr-72-400-normal.woff2", "fonts/files/noto-sans-kr-72-700-normal.woff2", "fonts/files/noto-sans-kr-73-400-normal.woff2", "fonts/files/noto-sans-kr-73-700-normal.woff2", "fonts/files/noto-sans-kr-74-400-normal.woff2", "fonts/files/noto-sans-kr-74-700-normal.woff2", "fonts/files/noto-sans-kr-75-400-normal.woff2", "fonts/files/noto-sans-kr-75-700-normal.woff2", "fonts/files/noto-sans-kr-76-400-normal.woff2", "fonts/files/noto-sans-kr-76-700-normal.woff2", "fonts/files/noto-sans-kr-77-400-normal.woff2", "fonts/files/noto-sans-kr-77-700-normal.woff2", "fonts/files/noto-sans-kr-78-400-normal.woff2", "fonts/files/noto-sans-kr-78-700-normal.woff2", "fonts/files/noto-sans-kr-79-400-normal.woff2", "fonts/files/noto-sans-kr-79-700-normal.woff2", "fonts/files/noto-sans-kr-8-400-normal.woff2", "fonts/files/noto-sans-kr-8-700-normal.woff2", "fonts/files/noto-sans-kr-80-400-normal.woff2", "fonts/files/noto-sans-kr-80-700-normal.woff2", "fonts/files/noto-sans-kr-81-400-normal.woff2", "fonts/files/noto-sans-kr-81-700-normal.woff2", "fonts/files/noto-sans-kr-82-400-normal.woff2", "fonts/files/noto-sans-kr-82-700-normal.woff2", "fonts/files/noto-sans-kr-83-400-normal.woff2", "fonts/files/noto-sans-kr-83-700-normal.woff2", "fonts/files/noto-sans-kr-84-400-normal.woff2", "fonts/files/noto-sans-kr-84-700-normal.woff2", "fonts/files/noto-sans-kr-85-400-normal.woff2", "fonts/files/noto-sans-kr-85-700-normal.woff2", "fonts/files/noto-sans-kr-86-400-normal.woff2", "fonts/files/noto-sans-kr-86-700-normal.woff2", "fonts/files/noto-sans-kr-87-400-normal.woff2", "fonts/files/noto-sans-kr-87-700-normal.woff2", "fonts/files/noto-sans-kr-88-400-normal.woff2", "fonts/files/noto-sans-kr-88-700-normal.woff2", "fonts/files/noto-sans-kr-89-400-normal.woff2", "fonts/files/noto-sans-kr-89-700-normal.woff2", "fonts/files/noto-sans-kr-9-400-normal.woff2", "fonts/files/noto-sans-kr-9-700-normal.woff2", "fonts/files/noto-sans-kr-90-400-normal.woff2", "fonts/files/noto-sans-kr-90-700-normal.woff2", "fonts/files/noto-sans-kr-91-400-normal.woff2", "fonts/files/noto-sans-kr-91-700-normal.woff2", "fonts/files/noto-sans-kr-92-400-normal.woff2", "fonts/files/noto-sans-kr-92-700-normal.woff2", "fonts/files/noto-sans-kr-93-400-normal.woff2", "fonts/files/noto-sans-kr-93-700-normal.woff2", "fonts/files/noto-sans-kr-94-400-normal.woff2", "fonts/files/noto-sans-kr-94-700-normal.woff2", "fonts/files/noto-sans-kr-95-400-normal.woff2", "fonts/files/noto-sans-kr-95-700-normal.woff2", "fonts/files/noto-sans-kr-96-400-normal.woff2", "fonts/files/noto-sans-kr-96-700-normal.woff2", "fonts/files/noto-sans-kr-97-400-normal.woff2", "fonts/files/noto-sans-kr-97-700-normal.woff2", "fonts/files/noto-sans-kr-98-400-normal.woff2", "fonts/files/noto-sans-kr-98-700-normal.woff2", "fonts/files/noto-sans-kr-99-400-normal.woff2", "fonts/files/noto-sans-kr-99-700-normal.woff2", "fonts/files/noto-sans-kr-latin-400-normal.woff2", "fonts/files/noto-sans-kr-latin-700-normal.woff2", "fonts/files/noto-sans-kr-latin-ext-400-normal.woff2", "fonts/files/noto-sans-kr-latin-ext-700-normal.woff2", "fonts/files/noto-sans-kr-vietnamese-400-normal.woff2", "fonts/files/noto-sans-kr-vietnamese-700-normal.woff2", "fonts/fonts.css", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-mask-512.png", "index.html", "luyen/data/kr.js", "luyen/index.html", "luyen/vendor/hg.js", "manifest.webmanifest", "ngu-phap/index.html", "nhan-vo.css", "offline.js", "viet-tay/index.html"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VER).then(async c => {
    for(let i = 0; i < FILES.length; i += 20) await c.addAll(FILES.slice(i, i + 20).map(u => new Request(u, {cache:"reload"})));
  }).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  const pre = VER.split("-")[0] + "-";
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(pre) && k !== VER).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const r = e.request; if(r.method !== "GET") return;
  const u = new URL(r.url); if(u.origin !== location.origin || u.pathname.endsWith("/nhac-hoc.json")) return;
  e.respondWith((async () => {
    const c = await caches.open(VER);
    let hit = await c.match(r, {ignoreSearch:true});
    if(!hit && u.pathname.endsWith("/")) hit = await c.match(u.pathname + "index.html");
    if(hit) return hit;
    try{ const res = await fetch(r); if(res.ok) c.put(r, res.clone()); return res; }
    catch(err){ return (await c.match("./index.html")) || Response.error(); }
  })());
});
/* nhắc học: nội dung lấy từ tóm tắt tiến độ app lưu gần nhất */
const LANG = {"L": "kr", "name": "Tiếng Hàn"};
const dnum = d => Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
async function getJ(k){ try{ const r = await (await caches.open("hm-state")).match(self.location.origin + k); return r ? await r.json() : null; }catch(e){ return null; } }
async function putJ(k, v){ try{ await (await caches.open("hm-state")).put(self.location.origin + k, new Response(JSON.stringify(v), {headers:{"content-type":"application/json"}})); }catch(e){} }
/* lấy n từ kế tiếp, lần sau lấy tiếp các từ sau đó */
async function takeWords(L, n){
  const wl = await getJ("/__hm-words-" + L); if(!n || !wl || !wl.list || !wl.list.length) return [];
  /* bỏ qua các từ vừa hiện gần đây, hết từ mới thì quay lại từ đầu */
  let seen = ((await getJ("/__hm-rot-" + L)) || {}).seen || [];
  let fresh = wl.list.filter(x => !seen.includes(x.h));
  if(fresh.length < Math.min(n, wl.list.length)){ seen = []; fresh = wl.list; }
  const out = fresh.slice(0, n);
  await putJ("/__hm-rot-" + L, {seen:seen.concat(out.map(x => x.h)).slice(-80)});
  return out;
}
const wline = x => x.h + " – " + x.m;
/* mốc vừa tới là loại nào: mốc gần giờ hiện tại nhất (trong khoảng 3 phút trước đến 20 phút sau) */
function kindNow(st){
  const sc = st && st.sched; if(!sc || !sc.length) return "r";
  const now = new Date(), mins = now.getHours() * 60 + now.getMinutes();
  let best = null, bd = 99;
  for(const x of sc){ let d = (mins - (+x.t.slice(0, 2) * 60 + +x.t.slice(3)) + 1440) % 1440; if(d > 1436) d -= 1440; if(d >= -3 && d <= 20 && Math.abs(d) < bd){ bd = Math.abs(d); best = x; } }
  return best && best.k === "v" ? "v" : "r";
}
async function remindNote(L, st){
  const name = LANG.name, title = "Học " + name.charAt(0).toLowerCase() + name.slice(1);
  if(!st) return {title, body:"Đến giờ học rồi. Bấm để mở bài hôm nay."};
  const now = new Date(), td = dnum(now), off = Math.max(0, Math.min(14, td - st.td));
  const sameDay = off === 0, wd = (now.getDay() + 6) % 7;
  const streakNow = st.streak && (sameDay || (off === 1)) ? st.streak : 0;
  if(sameDay && (st.doneToday || st.left === 0) && st.doneN > 0)
    return {title, body:"Hôm nay bạn đã học xong." + (streakNow ? " Chuỗi " + streakNow + " ngày, mai giữ tiếp nhé." : "")};
  const due = st.due ? st.due[off] : 0;
  if(st.planOn && st.week){
    const q = st.week[wd];
    if(!q.n) return {title, body:"Hôm nay là ngày nghỉ trong kế hoạch." + (due ? " Có khoảng " + due + " câu đến hạn ôn nếu bạn muốn." : "")};
    const parts = [];
    if(q.rev !== 0 && due) parts.push("ôn " + (q.rev > 0 ? Math.min(q.rev, due) : due) + " câu");
    if(q.w) parts.push(q.w + " từ mới"); if(q.g) parts.push(q.g + " mẫu ngữ pháp"); if(q.k) parts.push(q.k + " kanji");
    if(q.o) parts.push(q.o + " câu luyện thêm");
    const left = sameDay && st.left ? "Còn " + st.left + " câu trong kế hoạch hôm nay. " : "";
    return {title, body:((left || "Hôm nay: " + parts.join(", ") + ". ") + (streakNow ? "Chuỗi đang là " + streakNow + " ngày." : "")).trim()};
  }
  const left = sameDay ? st.left : st.goal;
  return {title, body:"Còn " + left + " câu là đủ mục tiêu hôm nay" + (due ? ", trong đó khoảng " + due + " câu đến hạn ôn" : "") + "." + (streakNow ? " Chuỗi đang là " + streakNow + " ngày." : "")};
}
async function showRemind(L, kind){
  const st = await getJ("/__hm-state-" + L), vw = (st && st.vw) || {r:1, n:3};
  if(kind !== "r" && kind !== "v") kind = kindNow(st);
  let title, body, actions = [];
  if(kind === "v"){
    const ws = await takeWords(L, vw.n || 3);
    if(ws.length){
      const name = LANG.name.charAt(0).toLowerCase() + LANG.name.slice(1);
      if(ws.length === 1){ title = ws[0].h; body = ws[0].m + "\n" + (ws[0].t === "mới" ? "Từ mới " : "Ôn lại · ") + name; }
      else { title = ws.length + " từ " + name + " cho bạn"; body = ws.map(wline).join("\n"); }
      actions = [{action:"next", title:"Từ khác"}, {action:"open", title:"Học ngay"}];
    } else kind = "r";
  }
  if(kind === "r"){
    const n = await remindNote(L, st), ws = await takeWords(L, vw.r);
    title = n.title; body = n.body + (ws.length ? "\nTừ hôm nay: " + ws.map(wline).join("; ") : "");
  }
  return self.registration.showNotification(title, {body, icon:"icons/icon-192.png", badge:"icons/icon-192.png", tag:"nhac-hoc-" + L + (kind === "v" ? "-tu" : ""), renotify:true, data:{url:"luyen/index.html", L}, actions, lang:"vi"});
}
self.addEventListener("push", e => {
  let L = LANG.L; try{ const d = e.data && e.data.json(); if(d && d.L) L = d.L; }catch(err){}
  e.waitUntil(showRemind(L));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  if(e.action === "next"){ e.waitUntil(showRemind((e.notification.data && e.notification.data.L) || LANG.L, "v")); return; }
  const url = new URL((e.notification.data && e.notification.data.url) || "luyen/index.html", self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({type:"window", includeUncontrolled:true}).then(cs => {
    for(const c of cs){ if(c.url.startsWith(self.registration.scope) && "focus" in c){ c.navigate(url).catch(() => {}); return c.focus(); } }
    return self.clients.openWindow(url);
  }));
});
self.addEventListener("message", e => {
  if(e.data && e.data.remindTest){ e.waitUntil(showRemind(e.data.remindTest, e.data.kind)); return; }
  if(e.data === "status") caches.open(VER).then(c => c.keys()).then(ks => e.source.postMessage({ver:VER, have:ks.length, total:FILES.length}));
});
