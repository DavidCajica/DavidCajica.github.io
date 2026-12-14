document.addEventListener("DOMContentLoaded", () => {
  const items = Array.from(document.querySelectorAll(".project-item"));
  const filterBtns = document.querySelectorAll(".filter-btn");

  const stageMedia = document.getElementById("stageMediaContainer");
  const stageTech = document.getElementById("stageTech");
  const stageTitle = document.getElementById("stageTitle");
  const stageDesc = document.getElementById("stageDesc");
  const stageLink = document.getElementById("stageLink");
  const stageCounter = document.getElementById("stageCounter");
  const prevBtn = document.getElementById("prevProject");
  const nextBtn = document.getElementById("nextProject");

  if (!items.length || !stageMedia) return;

  let currentItem = items[0];

  function toYouTubeEmbedUrl(url) {
    if (!url) return "";
    if (url.includes("/embed/")) return url;

    const watchMatch = url.match(/[?&]v=([^&]+)/);
    if (watchMatch && watchMatch[1]) {
      return `https://www.youtube.com/embed/${watchMatch[1]}`;
    }

    const shortMatch = url.match(/youtu\.be\/([^?&]+)/);
    if (shortMatch && shortMatch[1]) {
      return `https://www.youtube.com/embed/${shortMatch[1]}`;
    }

    return url;
  }

  function getVisibleItems() {
    return items.filter((item) => item.style.display !== "none");
  }

  function loadProject(item) {
    if (!item) return;
    currentItem = item;

    const visibleItems = getVisibleItems();
    const visiblePos = visibleItems.indexOf(item);
    const total = visibleItems.length || items.length;
    const displayNum = visiblePos >= 0 ? visiblePos + 1 : 1;

    const type = item.dataset.type;
    const src = item.dataset.src;
    const linkUrl = item.dataset.link;
    const linkLabel = item.dataset.linkLabel || "Abrir enlace externo ↗";

    items.forEach((el) => el.classList.remove("active"));
    item.classList.add("active");

    stageTech.textContent = item.dataset.tech || "";
    stageTitle.textContent = item.dataset.title || "";
    stageDesc.textContent = item.dataset.desc || "";
    stageCounter.textContent = `${displayNum} / ${total}`;

    if (stageLink) {
      if (linkUrl) {
        stageLink.href = linkUrl;
        stageLink.textContent = linkLabel;
        stageLink.style.display = "inline-block";
      } else {
        stageLink.removeAttribute("href");
        stageLink.style.display = "none";
      }
    }

    stageMedia.innerHTML = "";
    if (type === "youtube") {
      const iframe = document.createElement("iframe");
      iframe.src = toYouTubeEmbedUrl(src);
      iframe.title = item.dataset.title || "Reproductor de video";
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      iframe.referrerPolicy = "strict-origin-when-cross-origin";
      iframe.allowFullscreen = true;
      stageMedia.appendChild(iframe);
    } else if (type === "video") {
      const video = document.createElement("video");
      video.src = src;
      video.controls = true;
      stageMedia.appendChild(video);
    } else {
      const img = document.createElement("img");
      img.src = src;
      img.alt = item.dataset.title || "Vista previa del proyecto";
      stageMedia.appendChild(img);
    }
  }

  items.forEach((item) => {
    item.addEventListener("click", () => {
      loadProject(item);
      document.querySelector(".stage-viewer")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  });

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.dataset.filter;

      items.forEach((item) => {
        if (filter === "all" || item.dataset.category === filter) {
          item.style.display = "flex";
        } else {
          item.style.display = "none";
        }
      });

      const visible = getVisibleItems();
      if (visible.length > 0) {
        if (currentItem.style.display === "none") {
          loadProject(visible[0]);
        } else {
          loadProject(currentItem);
        }
      }
    });
  });

  prevBtn?.addEventListener("click", () => {
    const visible = getVisibleItems();
    if (!visible.length) return;
    const idx = visible.indexOf(currentItem);
    const newIndex = (idx - 1 + visible.length) % visible.length;
    loadProject(visible[newIndex]);
  });

  nextBtn?.addEventListener("click", () => {
    const visible = getVisibleItems();
    if (!visible.length) return;
    const idx = visible.indexOf(currentItem);
    const newIndex = (idx + 1) % visible.length;
    loadProject(visible[newIndex]);
  });

  loadProject(items[0]);
});