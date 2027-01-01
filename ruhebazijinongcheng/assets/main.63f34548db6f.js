
(function(){
  "use strict";

  /* 1. 移动端导航折叠 */
  var navToggle = document.getElementById("navToggle");
  var siteNav = document.getElementById("siteNav");
  navToggle.addEventListener("click", function(){
    var open = siteNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
  siteNav.addEventListener("click", function(e){
    if(e.target.tagName === "A" && window.innerWidth < 900){
      siteNav.classList.remove("open");
      navToggle.setAttribute("aria-expanded","false");
    }
  });

  /* 2. 标签筛选 + 搜索过滤 */
  var cards = Array.prototype.slice.call(document.querySelectorAll("#modeGrid .card"));
  var chips = Array.prototype.slice.call(document.querySelectorAll(".chip"));
  var searchInput = document.getElementById("modeSearch");
  var clearSearch = document.getElementById("clearSearch");
  var emptyTip = document.getElementById("emptyTip");
  var currentTag = "all";

  function applyFilter(){
    var kw = (searchInput.value || "").trim().toLowerCase();
    var visible = 0;
    cards.forEach(function(card){
      var tagOk = (currentTag === "all") || (card.getAttribute("data-tag") === currentTag);
      var haystack = (card.getAttribute("data-text") + " " + card.textContent).toLowerCase();
      var kwOk = !kw || haystack.indexOf(kw) !== -1;
      var show = tagOk && kwOk;
      card.classList.toggle("hidden", !show);
      if(show){ visible++; }
    });
    emptyTip.classList.toggle("show", visible === 0);
  }

  chips.forEach(function(chip){
    chip.addEventListener("click", function(){
      chips.forEach(function(c){ c.setAttribute("aria-pressed","false"); });
      chip.setAttribute("aria-pressed","true");
      currentTag = chip.getAttribute("data-tag");
      applyFilter();
    });
  });

  searchInput.addEventListener("input", applyFilter);
  clearSearch.addEventListener("click", function(){
    searchInput.value = "";
    currentTag = "all";
    chips.forEach(function(c){ c.setAttribute("aria-pressed", c.getAttribute("data-tag") === "all" ? "true" : "false"); });
    applyFilter();
    searchInput.focus();
  });

  /* 3. 点赞数字变化 */
  document.querySelectorAll(".like-btn").forEach(function(btn){
    btn.addEventListener("click", function(){
      var numEl = btn.querySelector(".like-num");
      var base = parseInt(btn.getAttribute("data-count"), 10) || 0;
      var liked = btn.classList.toggle("active-like");
      numEl.textContent = liked ? base + 1 : base;
      if(liked){ showToast("已点赞，感谢你的肯定"); }
    });
  });

  /* 4. 收藏状态切换 */
  document.querySelectorAll(".fav-btn").forEach(function(btn){
    btn.addEventListener("click", function(){
      var on = btn.classList.toggle("active");
      btn.textContent = on ? "★ 已收藏" : "☆ 收藏";
      showToast(on ? "已加入收藏" : "已取消收藏");
    });
  });

  /* 5. FAQ 展开折叠 */
  document.querySelectorAll(".faq-q").forEach(function(btn){
    btn.addEventListener("click", function(){
      var expanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", expanded ? "false" : "true");
      var panel = btn.nextElementSibling;
      if(panel){ panel.classList.toggle("open", !expanded); }
    });
  });

  /* 6. 复制链接 / 分享提示 */
  function showToast(msg){
    var t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(function(){ t.classList.remove("show"); }, 2200);
  }

  var copyLink = document.getElementById("copyLink");
  copyLink.addEventListener("click", function(){
    var url = window.location.href;
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(url).then(function(){
        showToast("链接已复制到剪贴板");
      }).catch(function(){
        showToast("复制失败，请手动复制地址栏链接");
      });
    }else{
      showToast("当前浏览器不支持自动复制，请手动复制地址栏链接");
    }
  });

  var shareBtn = document.getElementById("shareBtn");
  shareBtn.addEventListener("click", function(){
    if(navigator.share){
      navigator.share({
        title: document.title,
        text: "如何把自己弄成小喷泉的趣味玩法指南",
        url: window.location.href
      }).catch(function(){});
    }else{
      showToast("请复制页面链接后分享给好友");
    }
  });

  /* 7. 回到顶部 */
  var toTop = document.getElementById("toTop");
  window.addEventListener("scroll", function(){
    toTop.classList.toggle("show", window.scrollY > 420);
  }, {passive:true});
  toTop.addEventListener("click", function(){
    window.scrollTo({top:0, behavior:"smooth"});
  });

})();
