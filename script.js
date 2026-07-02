const particles = document.querySelector(".particles");
const meteors = document.querySelector(".meteors");
const hearts = document.querySelector(".hearts");
const rose = document.querySelector(".rose");
const message = document.getElementById("message");
const music = document.getElementById("bgMusic");

let flowerOpened = false;

for (let i = 0; i < 170; i++) {
  const star = document.createElement("div");
  star.className = "star";
  star.style.left = Math.random() * 100 + "vw";
  star.style.top = Math.random() * 100 + "vh";
  star.style.animationDelay = Math.random() * 3 + "s";
  particles.appendChild(star);
}

for (let i = 0; i < 110; i++) {
  const spark = document.createElement("div");
  spark.className = "spark";
  spark.innerHTML = "✦";
  spark.style.left = Math.random() * 100 + "vw";
  spark.style.top = Math.random() * 100 + "vh";
  spark.style.animationDelay = Math.random() * 2 + "s";
  particles.appendChild(spark);
}

for (let i = 0; i < 9; i++) {
  const meteor = document.createElement("div");
  meteor.className = "meteor";
  meteor.style.top = Math.random() * 70 + "vh";
  meteor.style.left = Math.random() * 100 + "vw";
  meteor.style.animationDelay = i * 1.2 + "s";
  meteors.appendChild(meteor);
}

for (let i = 0; i < 25; i++) {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.innerHTML = "♡";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDelay = Math.random() * 6 + "s";
  hearts.appendChild(heart);
}

function openFlower() {
  rose.classList.add("open");

  if (music && music.paused) {
    music.play().catch(() => {
      console.log("Müzik başlatılamadı. Dosya adını veya tarayıcı iznini kontrol et.");
    });
  }

  if (!flowerOpened) {
    flowerOpened = true;

    setTimeout(() => {
      message.innerHTML = `
        Bu çiçek hiç solmayacak...<br>
        Çünkü senin için açtı Zeynep. ♡
      `;
      message.classList.add("show");
    }, 4200);
  }

  for (let i = 0; i < 35; i++) {
    setTimeout(() => {
      const heart = document.createElement("div");
      heart.className = "heart";
      heart.innerHTML = "♡";
      heart.style.left = 35 + Math.random() * 30 + "vw";
      heart.style.animationDelay = "0s";
      hearts.appendChild(heart);

      setTimeout(() => {
        heart.remove();
      }, 7000);
    }, i * 120);
  }
}

function toggleMusic() {
  if (!music) return;

  if (music.paused) {
    music.play().catch(() => {
      console.log("Müzik başlatılamadı.");
    });
  } else {
    music.pause();
  }
}