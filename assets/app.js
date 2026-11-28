/* 第三稿 · 一点点增强脚本
   这个文件只做四件事：切主题、阅读进度、首页搜索、画头像。
   关掉它，页面照样能看、能读、能搜到。 */
(function () {
  'use strict';

  /* ---------- 明暗主题 ---------- */
  var themeBtn = document.getElementById('themeBtn');
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var cur = document.documentElement.getAttribute('data-theme');
      var nxt = cur === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', nxt);
      try { localStorage.setItem('theme', nxt); } catch (e) { /* 忽略 */ }
    });
  }

  /* ---------- 阅读进度条 ---------- */
  var bar = document.getElementById('progress');
  if (bar) {
    var onScroll = function () {
      var d = document.documentElement;
      var max = d.scrollHeight - d.clientHeight;
      bar.style.width = (max > 0 ? (d.scrollTop / max) * 100 : 0) + '%';
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
  }

  /* ---------- 首页搜索（可选增强） ---------- */
  var input = document.getElementById('search');
  if (input) {
    input.addEventListener('input', function () {
      var q = input.value.trim().toLowerCase();
      var cards = document.querySelectorAll('.post-card');
      var empty = document.getElementById('empty');
      var visible = 0;

      for (var i = 0; i < cards.length; i++) {
        var hay = cards[i].getAttribute('data-search') || '';
        var hit = !q || hay.indexOf(q) > -1;
        cards[i].hidden = !hit;
        if (hit) { visible++; }
      }
      if (empty) { empty.hidden = visible !== 0; }
    });
  }

  /* ---------- 关于页的像素头像 ----------
     h 头发 / s 皮肤 / e 眼睛 / m 嘴 / c 衣服 / . 透明
     衣服颜色走 CSS 变量，会跟着主题变。 */
  var AVATAR = {
    map: [
      '....hhhh....',
      '...hhhhhh...',
      '..hhhhhhhh..',
      '..hhhhhhhh..',
      '..hssssssh..',
      '..hsessesh..',
      '..hssssssh..',
      '..hssssssh..',
      '...ssmmss...',
      '...ssssss...',
      '..cccccccc..',
      '..cccccccc..'
    ],
    colors: {
      h: '#2f2621',
      s: '#e9b98d',
      e: '#2b211c',
      m: '#b8544a'
    }
  };

  function avatarSVG() {
    var h = AVATAR.map.length;
    var w = AVATAR.map[0].length;
    var rects = '';

    for (var y = 0; y < h; y++) {
      var row = AVATAR.map[y];
      for (var x = 0; x < w; x++) {
        var ch = row.charAt(x);
        if (ch === '.') { continue; }
        if (ch === 'c') {
          rects += '<rect x="' + x + '" y="' + y + '" width="1" height="1" class="px-cloth"/>';
        } else if (AVATAR.colors[ch]) {
          rects += '<rect x="' + x + '" y="' + y + '" width="1" height="1" fill="' +
            AVATAR.colors[ch] + '"/>';
        }
      }
    }

    return '<svg viewBox="0 0 ' + w + ' ' + h + '" shape-rendering="crispEdges" ' +
      'role="img" aria-label="阿龙的像素头像">' + rects + '</svg>';
  }

  var avatarBox = document.getElementById('aboutAvatar');
  if (avatarBox) { avatarBox.innerHTML = avatarSVG(); }
})();
