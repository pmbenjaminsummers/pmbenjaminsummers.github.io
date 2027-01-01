
(function(){
  "use strict";

  /* 1. 移动端导航折叠 */
  var navToggle = document.getElementById('navToggle');
  var siteNav = document.getElementById('siteNav');
  navToggle.addEventListener('click', function(){
    var open = siteNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  siteNav.addEventListener('click', function(e){
    if(e.target.tagName === 'A' && window.innerWidth < 900){
      siteNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded','false');
    }
  });

  /* 2. 图集标签筛选 + 搜索过滤 */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tab'));
  var cards = Array.prototype.slice.call(document.querySelectorAll('#galleryGrid .card'));
  var searchForm = document.getElementById('searchForm');
  var searchInput = document.getElementById('searchInput');
  var filterNote = document.getElementById('filterNote');
  var emptyState = document.getElementById('emptyState');
  var activeFilter = 'all';
  var activeQuery = '';

  function applyFilter(){
    var shown = 0;
    cards.forEach(function(card){
      var tags = card.getAttribute('data-tags') || '';
      var title = (card.getAttribute('data-title') || '') + ' ' + card.textContent;
      var tagOk = (activeFilter === 'all') || tags.indexOf(activeFilter) !== -1;
      var queryOk = !activeQuery || title.toLowerCase().indexOf(activeQuery.toLowerCase()) !== -1;
      var ok = tagOk && queryOk;
      card.style.display = ok ? '' : 'none';
      if(ok){ shown++; }
    });
    filterNote.textContent = '当前显示 ' + shown + ' 组图集' + (activeFilter === 'all' ? '' : '（标签：' + activeFilter + '）') + (activeQuery ? '（关键词：' + activeQuery + '）' : '') + '。';
    emptyState.classList.toggle('show', shown === 0);
  }

  tabs.forEach(function(tab){
    tab.addEventListener('click', function(){
      tabs.forEach(function(t){ t.setAttribute('aria-pressed','false'); });
      tab.setAttribute('aria-pressed','true');
      activeFilter = tab.getAttribute('data-filter');
      applyFilter();
    });
  });

  searchForm.addEventListener('submit', function(e){
    e.preventDefault();
    activeQuery = searchInput.value.trim();
    applyFilter();
  });
  searchInput.addEventListener('input', function(){
    activeQuery = searchInput.value.trim();
    applyFilter();
  });

  /* 3. FAQ 展开折叠 */
  document.querySelectorAll('.faq-q').forEach(function(btn){
    btn.addEventListener('click', function(){
      var item = btn.closest('.faq-item');
      var isOpen = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  });

  /* 4. 点赞 */
  var likeBtn = document.getElementById('likeBtn');
  var likeCount = document.getElementById('likeCount');
  var liked = false;
  var baseLikes = 342;
  likeBtn.addEventListener('click', function(){
    liked = !liked;
    likeBtn.classList.toggle('active', liked);
    likeBtn.setAttribute('aria-pressed', liked ? 'true' : 'false');
    likeCount.textContent = String(baseLikes + (liked ? 1 : 0));
    showToast(liked ? '已点赞，感谢支持' : '已取消点赞');
  });

  /* 5. 收藏切换 */
  var favBtn = document.getElementById('favBtn');
  var favLabel = document.getElementById('favLabel');
  var faved = false;
  favBtn.addEventListener('click', function(){
    faved = !faved;
    favBtn.classList.toggle('active', faved);
    favBtn.setAttribute('aria-pressed', faved ? 'true' : 'false');
    favLabel.textContent = faved ? '已收藏' : '收藏';
    showToast(faved ? '已加入收藏' : '已取消收藏');
  });

  /* 6. 复制链接 */
  var copyBtn = document.getElementById('copyBtn');
  copyBtn.addEventListener('click', function(){
    var url = window.location.href;
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(url).then(function(){
        showToast('链接已复制到剪贴板');
      }).catch(function(){
        fallbackCopy(url);
      });
    }else{
      fallbackCopy(url);
    }
  });
  function fallbackCopy(text){
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly','');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    document.body.appendChild(ta);
    ta.select();
    try{
      document.execCommand('copy');
      showToast('链接已复制到剪贴板');
    }catch(err){
      showToast('复制失败，请手动复制地址栏链接');
    }
    document.body.removeChild(ta);
  }

  /* 7. 分享提示 */
  var shareBtn = document.getElementById('shareBtn');
  shareBtn.addEventListener('click', function(){
    if(navigator.share){
      navigator.share({title: document.title, url: window.location.href}).catch(function(){
        showToast('可复制页面链接分享给好友');
      });
    }else{
      showToast('可复制页面链接分享给好友');
    }
  });

  /* 8. Toast */
  var toastEl = document.getElementById('toast');
  var toastTimer = null;
  function showToast(msg){
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    if(toastTimer){ clearTimeout(toastTimer); }
    toastTimer = setTimeout(function(){
      toastEl.classList.remove('show');
    }, 2200);
  }

  /* 9. 回到顶部 */
  var backTop = document.getElementById('backTop');
  function toggleBackTop(){
    backTop.classList.toggle('show', window.pageYOffset > 420);
  }
  window.addEventListener('scroll', toggleBackTop, {passive:true});
  toggleBackTop();
  backTop.addEventListener('click', function(){
    window.scrollTo({top:0, behavior:'smooth'});
  });

  applyFilter();
})();
