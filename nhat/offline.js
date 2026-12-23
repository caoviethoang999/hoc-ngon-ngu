/* Bản offline: link tới trang khác trỏ vào trang trong gói */
(function(){
  var MAP = {"JZf6sbtsntEmUFmzCVMoj5": "luyen/index.html", "TM6sztssvGavUsnxxj37gS": "tra-cuu/index.html", "L6SnwB8dkaHgfXxGaDQLwa": "kho/index.html", "DonhSSWpNAJBiiGR5isr4o": "viet-tay/index.html"}, BASE = document.currentScript.src.replace(/offline\.js(\?.*)?$/, "");
  function fix(a){ var m = /claude\.ai\/artifact\/([A-Za-z0-9]+)/.exec(a.getAttribute("href") || ""); if(m && MAP[m[1]]){ a.setAttribute("href", BASE + MAP[m[1]]); a.removeAttribute("target"); } }
  document.addEventListener("click", function(e){ var a = e.target.closest && e.target.closest("a[href]"); if(a) fix(a); }, true);
  window.__OFFLINE__ = true; window.__OFFMAP = MAP;
  if("serviceWorker" in navigator && /^https?:/.test(location.protocol)){
    navigator.serviceWorker.register(BASE + "sw.js").then(function(r){ r.update().catch(function(){}); }).catch(function(){});
    /* có bản mới đã tải xong: báo để tải lại trang */
    var had = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener("controllerchange", function(){
      if(!had){ had = true; return; }
      if(document.getElementById("hmNew")) return;
      var b = document.createElement("div"); b.id = "hmNew"; b.setAttribute("role", "status");
      b.style.cssText = "position:fixed;left:50%;bottom:calc(76px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:99999;display:flex;gap:12px;align-items:center;background:#1c1b1f;color:#fff;padding:10px 12px 10px 16px;border-radius:8px;font:500 14px/1.3 system-ui,sans-serif;box-shadow:0 4px 18px rgba(0,0,0,.25);max-width:calc(100% - 24px)";
      b.innerHTML = '<span>Đã có bản cập nhật mới.</span><button type="button" style="font:600 14px system-ui,sans-serif;border:0;border-radius:8px;padding:8px 12px;background:#fff;color:#1c1b1f;cursor:pointer">Tải lại</button>';
      b.querySelector("button").onclick = function(){ location.reload(); };
      document.body.appendChild(b);
    });
  }
})();
