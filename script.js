// move cards data
// image files: card1.png ~ card11.png
const moveCards = [
  {
    id: 1,
    name: "1\uBC88 \uCE74\uB4DC",
    hp: 60,
    image: "card1.png"
  },
  {
    id: 2,
    name: "2\uBC88 \uCE74\uB4DC",
    hp: 70,
    image: "card2.png"
  },
  {
    id: 3,
    name: "3\uBC88 \uCE74\uB4DC",
    hp: 80,
    image: "card3.png"
  },
  {
    id: 4,
    name: "4\uBC88 \uCE74\uB4DC",
    hp: 70,
    image: "card4.png"
  },
  {
    id: 5,
    name: "5\uBC88 \uCE74\uB4DC",
    hp: 90,
    image: "card5.png"
  },
  {
    id: 6,
    name: "6\uBC88 \uCE74\uB4DC",
    hp: 70,
    image: "card6.png"
  },
  {
    id: 7,
    name: "7\uBC88 \uCE74\uB4DC",
    hp: 65,
    image: "card7.png"
  },
  {
    id: 8,
    name: "8\uBC88 \uCE74\uB4DC",
    hp: 75,
    image: "card8.png"
  },
  {
    id: 9,
    name: "9\uBC88 \uCE74\uB4DC",
    hp: 85,
    image: "card9.png"
  },
  {
    id: 10,
    name: "10\uBC88 \uCE74\uB4DC",
    hp: 70,
    image: "card10.png"
  },
  {
    id: 11,
    name: "11\uBC88 \uCE74\uB4DC",
    hp: 65,
    image: "card11.png"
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
  const drawAgainBtn = document.getElementById("draw-again");
  if (!randomCard || !drawAgainBtn) return;

  const frontTitle = randomCard.querySelector(".card-front .card-title");
  const frontHp = randomCard.querySelector(".card-front .card-hp");
  const frontImageFrame = randomCard.querySelector(".card-front .card-image-frame");

  function drawRandom() {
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
      randomCard.classList.add("flipped");
    }, 900);
  }

  randomCard.addEventListener("click", () => {
    const isFlipped = randomCard.classList.contains("flipped");
    if (!isFlipped) {
      drawRandom();
    } else {
      randomCard.classList.remove("flipped");
    }
  });

  drawAgainBtn.addEventListener("click", () => {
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

