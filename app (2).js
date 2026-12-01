/* UseItUp: plain JavaScript, no framework. Data is stored in localStorage (works offline). */
"use strict";
const KEY = "useitup.v1";
const PRESETS = [["Milk",7],["Eggs",21],["Bread",5],["Yogurt",10],["Spinach",5],["Cheese",14]];
const LOCS = ["Fridge","Freezer","Pantry"];
const defaults = { onboarded:false, items:[], tab:"Fridge",
  s:{ remind:true, time:"08:00", warn:2, size:100, contrast:false } };
let st = load();
const $ = s => document.querySelector(s);
const esc = t => String(t).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

function load(){ try { const d = JSON.parse(localStorage.getItem(KEY)); if (d) return { ...defaults, ...d, s:{ ...defaults.s, ...d.s } }; } catch(e){} return structuredClone(defaults); }
function save(){ try { localStorage.setItem(KEY, JSON.stringify(st)); } catch(e){} }
function iso(d){ const z = new Date(d.getTime() - d.getTimezoneOffset()*6e4); return z.toISOString().slice(0,10); }
function plus(days){ const d = new Date(); d.setDate(d.getDate()+days); return iso(d); }
function left(exp){ const t = new Date(); t.setHours(0,0,0,0); return Math.round((new Date(exp+"T00:00:00") - t)/864e5); }
function fmt(exp){ return new Date(exp+"T00:00:00").toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short",year:"numeric"}); }
function when(d){ return d<0 ? `Expired ${-d} day${d==-1?"":"s"} ago` : d==0 ? "Today" : `${d} day${d==1?"":"s"}`; }
function level(d){ return d<=0 ? 0 : d<=st.s.warn+1 ? 1 : 2; }
const GROUPS = [["!","Use today","Use first"],["~","Use soon","Use soon"],["OK","Fresh","Fresh"]];
function uid(){ return Date.now().toString(36)+Math.random().toString(36).slice(2,6); }
function applyPrefs(){ document.documentElement.style.fontSize = st.s.size+"%"; document.documentElement.classList.toggle("hc", st.s.contrast); }

let toastT;
function toast(msg, undo){
  const t = $("#toast"); t.innerHTML = `<span>${esc(msg)}</span>${undo?'<button id="undo">Undo</button>':""}`; t.classList.add("on");
  if (undo) $("#undo").onclick = () => { undo(); t.classList.remove("on"); };
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("on"), 6000);
}
function confirmBox(msg, yes){
  const d = $("#dlg"); $("#dlg-msg").textContent = msg;
  $("#dlg-no").onclick = () => d.close();
  $("#dlg-yes").onclick = () => { d.close(); yes(); };
  d.showModal();
}
const go = h => { location.hash = h; };
const bar = (title, back, extra="") => `<header class="bar">${back?`<button class="icon" aria-label="Back" data-go="${back}">&#8592;</button>`:""}<h1>${title}</h1>${extra}</header>`;

/* Screen 1: Welcome */
function welcome(){
  return `<main class="hero"><div class="big" aria-hidden="true">&#129482;</div><h1>Never waste food again</h1>
  <p>Track what you have and use it before it expires.</p>
  <label for="rt" style="text-align:left">Remind me daily at</label>
  <input id="rt" type="time" value="${st.s.time}" style="width:100%;min-height:48px;padding:.5rem;border:2px solid var(--line);border-radius:12px;background:var(--card);color:inherit">
  <button class="btn" id="start">Get Started</button><button class="link" id="skip">Skip for now</button></main>`;
}
function wireWelcome(){
  const finish = withTime => {
    if (withTime) st.s.time = $("#rt").value || "08:00";
    if (!st.items.length) st.items = [["Yogurt",0,"Fridge"],["Spinach",2,"Fridge"],["Leftover rice",3,"Fridge"],["Eggs",12,"Fridge"],["Frozen peas",90,"Freezer"],["Pasta",200,"Pantry"]]
      .map(([name,d,loc]) => ({ id:uid(), name, exp:plus(d), loc, added:iso(new Date()) }));
    st.onboarded = true; save(); go("#home");
  };
  $("#start").onclick = () => finish(true); $("#skip").onclick = () => finish(false);
}

/* Screen 2: Home */
function home(){
  const list = st.items.filter(i => i.loc === st.tab).sort((a,b) => a.exp.localeCompare(b.exp));
  let body = "";
  GROUPS.forEach(([ic,name], g) => {
    const rows = list.filter(i => level(left(i.exp)) === g); if (!rows.length) return;
    body += `<h2 class="grp"><span class="badge u${g}" aria-hidden="true">${ic}</span>${name}</h2>` + rows.map(i => {
      const d = left(i.exp);
      return `<button class="row-item u${g}" data-go="#item/${i.id}" aria-label="${esc(i.name)}, ${d<0?"expired":d==0?"expires today":"expires in "+when(d)}${g==0?", use first":""}"><span class="badge" aria-hidden="true">${ic}</span><span class="n">${esc(i.name)}</span><span class="d">${when(d)}</span></button>`;
    }).join("");
  });
  if (!list.length) body = `<div class="empty"><p>Nothing in your ${st.tab.toLowerCase()} yet. Tap Add item to log your first one.</p><button class="btn ghost" data-go="#add">Add item</button></div>`;
  return bar("UseItUp", "", `<button class="icon" aria-label="Settings" data-go="#settings">&#9881;</button>`) +
    `<div class="tabs" role="tablist" aria-label="Storage location">${LOCS.map(l => `<button class="tab" role="tab" aria-selected="${l===st.tab}" data-tab="${l}">${l}</button>`).join("")}</div>
    <main>${body}</main><button class="fab" data-go="#add">+ Add item</button>`;
}

/* Screen 3: Add / edit item */
function add(id){
  const it = st.items.find(i => i.id === id) || { name:"", exp:plus(7), loc:st.tab };
  return bar(id?"Edit item":"Add item", id?"#item/"+id:"#home") + `<main>
  <label for="nm">Name</label><input id="nm" type="text" value="${esc(it.name)}" autocomplete="off" aria-describedby="nm-err"><p class="err" id="nm-err" role="alert"></p>
  <div class="lbl" id="qp">Quick picks</div><div class="chips" role="group" aria-labelledby="qp">${PRESETS.map(([n,d]) => `<button type="button" class="tab" data-pick="${n}|${d}">${n} ${d}d</button>`).join("")}</div>
  <label for="ex">Expires on</label><input id="ex" type="date" value="${it.exp}">
  <div class="lbl" id="sl">Stored in</div><div class="chips" role="radiogroup" aria-labelledby="sl">${LOCS.map(l => `<label class="chip" style="margin:0"><input type="radio" name="loc" value="${l}" ${l===it.loc?"checked":""}><span>${l}</span></label>`).join("")}</div>
  <button class="btn" id="save">Save item</button></main>`;
}
function wireAdd(id){
  document.querySelectorAll("[data-pick]").forEach(b => b.onclick = () => { const [n,d] = b.dataset.pick.split("|"); $("#nm").value = n; $("#ex").value = plus(+d); $("#nm-err").textContent = ""; });
  $("#save").onclick = () => {
    const name = $("#nm").value.trim(), exp = $("#ex").value;
    if (!name) { $("#nm-err").textContent = "Please enter a name"; $("#nm").focus(); return; }
    if (!exp) { $("#nm-err").textContent = "Please choose an expiry date"; $("#ex").focus(); return; }
    const loc = document.querySelector("[name=loc]:checked").value;
    const ex = st.items.find(i => i.id === id);
    if (ex) Object.assign(ex, { name, exp, loc });
    else st.items.push({ id:uid(), name, exp, loc, added:iso(new Date()) });
    st.tab = loc; save(); toast(`${name} saved`); go(ex ? "#item/"+id : "#home");
  };
}

/* Screen 4: Item detail */
function detail(id){
  const it = st.items.find(i => i.id === id); if (!it) return home();
  const d = left(it.exp), g = level(d);
  return bar(esc(it.name), "#home", `<button class="icon" aria-label="Edit ${esc(it.name)}" data-go="#add/${id}">&#9998;</button>`) + `<main>
  <p class="big-d u${g}"><span class="badge u${g}" aria-hidden="true">${GROUPS[g][0]}</span> ${d<0?when(d):d==0?"Expires today":"Expires in "+when(d)}</p>
  <dl><dt>Expires</dt><dd>${fmt(it.exp)}</dd><dt>Stored in</dt><dd>${it.loc}</dd><dt>Added</dt><dd>${fmt(it.added)}</dd></dl>
  <button class="btn" id="used">Mark as used</button>
  <label for="ext" id="extl" hidden>New expiry date</label><input id="ext" type="date" value="${it.exp}" hidden>
  <button class="btn ghost" id="extend">Extend date</button>
  <button class="btn danger" id="trash">Throw away</button></main>`;
}
function wireDetail(id){
  const it = st.items.find(i => i.id === id); if (!it) return;
  const remove = msg => { const idx = st.items.indexOf(it); st.items.splice(idx,1); save(); go("#home"); toast(msg, () => { st.items.splice(idx,0,it); save(); route(); }); };
  $("#used").onclick = () => remove(`${it.name} marked as used`);
  $("#trash").onclick = () => confirmBox(`Throw away ${it.name}?`, () => remove(`${it.name} thrown away`));
  $("#extend").onclick = () => {
    const f = $("#ext");
    if (f.hidden) { f.hidden = false; $("#extl").hidden = false; f.focus(); $("#extend").textContent = "Save new date"; return; }
    if (f.value) { it.exp = f.value; save(); toast("Date extended"); route(); }
  };
}

/* Screen 5: Settings */
function settings(){
  const s = st.s;
  return bar("Settings","#home") + `<main>
  <div class="set"><label for="rm" style="margin:0">Daily reminder</label><input id="rm" type="checkbox" role="switch" ${s.remind?"checked":""}></div>
  <div class="set"><label for="rt2" style="margin:0">Reminder time</label><input id="rt2" type="time" value="${s.time}" style="min-height:48px;border:2px solid var(--line);border-radius:12px;background:var(--card);color:inherit;padding:0 .5rem"></div>
  <div class="set"><label for="wn" style="margin:0">Warn me</label><select id="wn" style="width:auto">${[1,2,3,5].map(n => `<option value="${n}" ${n==s.warn?"selected":""}>${n} day${n>1?"s":""} before</option>`).join("")}</select></div>
  <div class="set"><span id="ts">Text size</span><div class="seg" role="group" aria-labelledby="ts">${[["A-",90],["A",100],["A+",130]].map(([l,v]) => `<button data-size="${v}" aria-pressed="${s.size==v}" aria-label="Text size ${l}">${l}</button>`).join("")}</div></div>
  <div class="set"><label for="hc" style="margin:0">High contrast</label><input id="hc" type="checkbox" role="switch" ${s.contrast?"checked":""}></div>
  <button class="btn danger" id="clear" style="margin-top:1.5rem">Clear all data</button></main>`;
}
function wireSettings(){
  $("#rm").onchange = e => { st.s.remind = e.target.checked; save(); };
  $("#rt2").onchange = e => { st.s.time = e.target.value; save(); };
  $("#wn").onchange = e => { st.s.warn = +e.target.value; save(); };
  $("#hc").onchange = e => { st.s.contrast = e.target.checked; save(); applyPrefs(); };
  document.querySelectorAll("[data-size]").forEach(b => b.onclick = () => { st.s.size = +b.dataset.size; save(); applyPrefs(); route(); });
  $("#clear").onclick = () => confirmBox("Delete all items and settings?", () => { st = structuredClone(defaults); save(); applyPrefs(); go("#welcome"); });
}

/* Router */
function route(){
  const [name, arg] = (location.hash.slice(1) || (st.onboarded ? "home" : "welcome")).split("/");
  if (!st.onboarded && name !== "welcome") return go("#welcome");
  const a = $("#app");
  const screens = { welcome:[welcome,wireWelcome], home:[home,null], add:[()=>add(arg),()=>wireAdd(arg)], item:[()=>detail(arg),()=>wireDetail(arg)], settings:[settings,wireSettings] };
  const [view, wire] = screens[name] || screens.home;
  a.innerHTML = view(); if (wire) wire();
  a.querySelectorAll("[data-go]").forEach(b => b.onclick = () => go(b.dataset.go));
  a.querySelectorAll("[data-tab]").forEach(b => b.onclick = () => { st.tab = b.dataset.tab; save(); route(); });
  window.scrollTo(0,0); a.focus({ preventScroll:true });
}
applyPrefs();
addEventListener("hashchange", route);
route();
