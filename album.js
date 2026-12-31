/* Album photo : rangées à proportions conservées, visionneuse, vidéos. */
(function () {
  "use strict";
  var dataEl = document.getElementById("album-data");
  if (!dataEl) return;
  var photos = JSON.parse(dataEl.textContent);
  var mobile = window.matchMedia("(max-width: 760px)");

  function layoutGrid(grid) {
    var items = Array.prototype.slice.call(grid.querySelectorAll(".album-item"));
    if (!items.length) return;
    items.sort(function (a, b) { return Number(a.dataset.index) - Number(b.dataset.index); });
    grid.replaceChildren();
    var rows = [];
    if (mobile.matches) {
      var i = 0;
      while (i < items.length) {
        var r = Number(items[i].dataset.ratio);
        if (r >= 1.35) {
          rows.push([items[i]]);
          i += 1;
        } else if (i + 1 < items.length && Number(items[i + 1].dataset.ratio) < 1.35) {
          rows.push([items[i], items[i + 1]]);
          i += 2;
        } else {
          rows.push([items[i]]);
          i += 1;
        }
      }
    } else {
      var row = [], sum = 0;
      items.forEach(function (item) {
        var ratio = Number(item.dataset.ratio);
        var next = sum + ratio;
        if (row.length && (row.length >= 4 || next > 3.7)) {
          rows.push(row);
          row = [];
          sum = 0;
        }
        row.push(item);
        sum += ratio;
      });
      if (row.length) rows.push(row);
      if (rows.length > 1 && rows[rows.length - 1].length === 1 && rows[rows.length - 2].length > 2) {
        rows[rows.length - 1].unshift(rows[rows.length - 2].pop());
      }
    }
    rows.forEach(function (group) {
      var rowEl = document.createElement("div");
      rowEl.className = "photo-row album-row";
      group.forEach(function (item) {
        item.style.setProperty("--photo-ratio", item.dataset.ratio);
        rowEl.appendChild(item);
      });
      grid.appendChild(rowEl);
    });
  }

  function layoutAll() {
    Array.prototype.forEach.call(document.querySelectorAll(".album-grid"), layoutGrid);
  }
  layoutAll();
  mobile.addEventListener("change", layoutAll);

  var dialog = document.getElementById("album-lightbox");
  var current = 0;
  var opener = null;
  var lbImg = dialog.querySelector("img");
  var lbSource = dialog.querySelector("source");
  var lbCap = dialog.querySelector("figcaption");
  var lbCount = dialog.querySelector(".photo-lb-count");

  function show(i) {
    current = (i + photos.length) % photos.length;
    var p = photos[current];
    lbSource.srcset = p.webp;
    lbImg.src = p.jpg;
    lbImg.alt = p.caption;
    lbImg.width = p.w;
    lbImg.height = p.h;
    lbCap.innerHTML = p.html;
    lbCount.textContent = (current + 1) + " / " + photos.length;
  }

  function open(i, btn) {
    opener = btn;
    show(i);
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
    dialog.querySelector(".photo-lb-close").focus();
  }

  function close() {
    if (dialog.open) dialog.close();
    else dialog.removeAttribute("open");
    if (opener) opener.focus({ preventScroll: true });
  }

  document.querySelectorAll(".album-open").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var fig = btn.closest(".album-item");
      open(Number(fig.dataset.index), btn);
    });
  });
  dialog.querySelector(".photo-lb-close").addEventListener("click", close);
  dialog.querySelector(".photo-lb-prev").addEventListener("click", function () { show(current - 1); });
  dialog.querySelector(".photo-lb-next").addEventListener("click", function () { show(current + 1); });
  dialog.addEventListener("cancel", function (e) {
    e.preventDefault();
    close();
  });
  dialog.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") { e.preventDefault(); show(current + 1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); show(current - 1); }
    else if (e.key === "Escape") { e.preventDefault(); close(); }
    else if (e.key === "Tab") {
      var buttons = Array.prototype.slice.call(dialog.querySelectorAll("button"));
      var first = buttons[0], last = buttons[buttons.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  var touchX = null, touchY = null;
  dialog.addEventListener("touchstart", function (e) {
    touchX = e.changedTouches[0].clientX;
    touchY = e.changedTouches[0].clientY;
  }, { passive: true });
  dialog.addEventListener("touchend", function (e) {
    if (touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    var dy = e.changedTouches[0].clientY - touchY;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) show(current + (dx < 0 ? 1 : -1));
    touchX = null;
  }, { passive: true });

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  document.querySelectorAll(".album-video").forEach(function (fig) {
    var video = fig.querySelector("video");
    var toggle = fig.querySelector("button");
    var alt = video.getAttribute("aria-label") || "";
    video.muted = true;
    video.defaultMuted = true;
    var visible = false, manualPaused = false, manualPlayed = false;
    function sync() {
      var playing = !video.paused && !video.ended;
      fig.classList.toggle("is-playing", playing);
      toggle.setAttribute("aria-label", (playing ? "Mettre en pause la vidéo : " : "Lire la vidéo : ") + alt);
    }
    function play() {
      video.muted = true;
      var promise = video.play();
      if (promise && promise.catch) promise.catch(function () { sync(); });
      sync();
    }
    function update() {
      var allowed = !manualPaused && (!reduced.matches || manualPlayed);
      if (visible && allowed && !dialog.open) {
        if (video.paused) play();
      } else if (!video.paused) {
        video.pause();
      }
    }
    toggle.addEventListener("click", function () {
      if (video.paused) {
        manualPaused = false;
        manualPlayed = true;
        play();
      } else {
        manualPaused = true;
        manualPlayed = false;
        video.pause();
      }
      sync();
    });
    video.addEventListener("play", sync);
    video.addEventListener("pause", sync);
    if ("IntersectionObserver" in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          visible = entry.isIntersecting && entry.intersectionRatio > 0;
          if (!visible && reduced.matches) manualPlayed = false;
          update();
        });
      }, { threshold: [0, 0.2] });
      observer.observe(video);
    }
    reduced.addEventListener("change", function () {
      manualPlayed = false;
      update();
    });
  });
})();
