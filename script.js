const videos = [
  {
    title: "Video 1 – Akurapopo",
    url: "https://myvidplay.com/e/wlupgjx1u8qb",
    thumb: "1.jpg",
  },
  {
    title: "Video 2 – Yagesya",
    url: "https://myvidplay.com/e/falu6qsainkc",
    thumb: "https://thumbcdn.com/splash/zki0cfd23deprt7q.jpg",
  },
];

const SMARTLINK_1 =
  "https://www.effectivegatecpm.com/en8mwec56?key=b975620444667fcf512448dc6dca2100";

const SMARTLINK_2 =
  "https://www.effectivegatecpm.com/bb7vb5q1s7?key=699b316edbac2090ad71be4a07120586";

let index = 0;
let iklan1 = false;
let iklan2 = false;

const thumb = document.getElementById("thumb");
const thumbImg = thumb.querySelector("img");
const videoBox = document.getElementById("videoBox");
const iframe = document.getElementById("iframe");
const overlay = document.getElementById("overlay");
const title = document.getElementById("videoTitle");

const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

function loadVideo(i) {
  title.textContent = videos[i].title;
  thumbImg.src = videos[i].thumb;

  iframe.src = "";
  videoBox.classList.add("hidden");
  thumb.classList.remove("hidden");

  overlay.style.display = "block";

  // reset iklan video tiap ganti video
  iklan2 = false;
}

thumb.addEventListener("click", () => {
  // IKLAN 1 (thumbnail)
  if (!iklan1) {
    window.open(SMARTLINK_1, "_blank");
    iklan1 = true;
  }

  iframe.src = videos[index].url;
  thumb.classList.add("hidden");
  videoBox.classList.remove("hidden");
});

// IKLAN 2 (klik video pertama kali)
overlay.addEventListener("click", () => {
  if (!iklan2) {
    window.open(SMARTLINK_2, "_blank");
    iklan2 = true;
  }

  // lepas overlay supaya video bisa diklik normal
  overlay.style.display = "none";
});

prevBtn.addEventListener("click", () => {
  index = (index - 1 + videos.length) % videos.length;
  loadVideo(index);
});

nextBtn.addEventListener("click", () => {
  index = (index + 1) % videos.length;
  loadVideo(index);
});

// INIT
loadVideo(index);
