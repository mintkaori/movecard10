// move cards data
// image files: "1. 걷기.png" ~ "11. 기어가기.png"
const moveCards = [
  {
    id: 1,
    name: "1. 걷기",
    hp: 60,
    image: "1. 걷기.png"
  },
  {
    id: 2,
    name: "2. 뛰기",
    hp: 70,
    image: "2. 뛰기.png"
  },
  {
    id: 3,
    name: "3. 점핑",
    hp: 80,
    image: "3. 점핑.png"
  },
  {
    id: 4,
    name: "4. 호핑",
    hp: 70,
    image: "4. 호핑.png"
  },
  {
    id: 5,
    name: "5. 리핑",
    hp: 90,
    image: "5. 리핑.png"
  },
  {
    id: 6,
    name: "6. 스키핑",
    hp: 70,
    image: "6. 스키핑.png"
  },
  {
    id: 7,
    name: "7. 갤로핑",
    hp: 65,
    image: "7. 갤러핑.png"
  },
  {
    id: 8,
    name: "8. 사이드 스텝",
    hp: 75,
    image: "8. 사이드스텝.png"
  },
  {
    id: 9,
    name: "9. 슬라이딩",
    hp: 85,
    image: "9. 슬라이딩.png"
  },
  {
    id: 10,
    name: "10. 구르기",
    hp: 70,
    image: "10. 구르기.png"
  },
  {
    id: 11,
    name: "11. 기어가기",
    hp: 65,
    image: "11. 기어가기.png"
  }
];

// gallery view (all cards)
function renderGallery() {
  const grid = document.getElementById("card-grid");
  if (!grid) return;

  grid.innerHTML = "";

  moveCards.forEach((card) => {
    const cardEl = document.createElement("article");
    cardEl.className = "card";

    cardEl.innerHTML = `
      <div class="card-inner">
        <div class="card-face card-front">
          <div class="card-header">
            <span class="card-title">${card.name}</span>
            <span class="card-hp">HP ${card.hp}</span>
          </div>
          <div class="card-image-frame">
            <img src="${card.image}" alt="${card.name}" loading="lazy" />
          </div>
        </div>
      </div>
    `;

    grid.appendChild(cardEl);
  });
}

// random draw (single card)
function setupRandomDraw() {
  const randomCard = document.getElementById("random-card");
  if (!randomCard) return;

  const frontTitle = randomCard.querySelector(".card-front .card-title");
  const frontHp = randomCard.querySelector(".card-front .card-hp");
  const frontImageFrame = randomCard.querySelector(".card-front .card-image-frame");

  function drawRandom() {
    // 이미 돌고 있으면 무시
    if (randomCard.classList.contains("spinning")) return;

    randomCard.classList.add("spinning");

    const random = moveCards[Math.floor(Math.random() * moveCards.length)];
    if (!random) return;

    if (frontTitle) frontTitle.textContent = random.name;
    if (frontHp) frontHp.textContent = `HP ${random.hp}`;

    if (frontImageFrame) {
      frontImageFrame.innerHTML = `<img src="${random.image}" alt="${random.name}" />`;
    }

    setTimeout(() => {
      randomCard.classList.remove("spinning");
    }, 900);
  }

  randomCard.addEventListener("click", () => {
    drawRandom();
  });
}

// view toggle (gallery / random)
function setupViewToggle() {
  const buttons = document.querySelectorAll(".toggle-button");
  const galleryView = document.getElementById("gallery-view");
  const randomView = document.getElementById("random-view");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const view = btn.getAttribute("data-view");
      buttons.forEach((b) => b.classList.toggle("active", b === btn));

      if (view === "gallery") {
        galleryView?.classList.add("active");
        randomView?.classList.remove("active");
      } else {
        randomView?.classList.add("active");
        galleryView?.classList.remove("active");
      }
    });
  });
}

// init
document.addEventListener("DOMContentLoaded", () => {
  renderGallery();
  setupRandomDraw();
  setupViewToggle();
});
