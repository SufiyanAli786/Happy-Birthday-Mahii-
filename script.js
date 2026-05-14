document.addEventListener("DOMContentLoaded", function () {

  const giftBox = document.getElementById("giftBox");
  const surprise = document.getElementById("surprise");
  const music = document.getElementById("music");

  giftBox.addEventListener("click", function () {

    giftBox.style.display = "none";
    surprise.classList.remove("hidden");

    music.play().catch(() => {});

    startTypewriter();
    heartsFromEyes();
  });

});

/* 💌 TYPEWRITER MESSAGE */
function startTypewriter() {

  const text =
`For you, Mahnoor 💖✨


Happy Birthday 🎉 Mahnoor 🤍


May Allah always protect you from every sadness and every harm 🌙🕊️

May your life always be filled with peace, happiness, and endless smiles ✨😊

Stay blessed always 🤍🌸


I don’t even know how to say this properly… 😭

but I need to be honest with my feelings 🤍


I genuinely like you 💖


Not just because of your beauty… 🌸

but because of your eyes 👁️, your calm energy 🌙, and the way you exist ✨


Sometimes I really think…

how can someone feel like peace just by being there? 🕊️


I pray for your happiness, your safety, and your smile every single day 🌙🤍


And if I say it simply from the heart…

I really like you… 💫

in a soft, honest, and special way 🤍✨


— Sufiyan 💖`;

  let i = 0;
  const el = document.getElementById("typewriter");
  el.innerHTML = "";

  function type() {
    if (i < text.length) {
      el.innerHTML += text.charAt(i);
      i++;
      setTimeout(type, 35);
    }
  }

  type();
}

/* 💖 HEARTS FROM EYES */
function heartsFromEyes() {

  const area = document.getElementById("eyesArea");
  const rect = area.getBoundingClientRect();

  for (let i = 0; i < 40; i++) {

    const heart = document.createElement("div");
    heart.innerHTML = "💖";

    heart.style.position = "fixed";
    heart.style.left = rect.left + rect.width / 2 + "px";
    heart.style.top = rect.top + "px";
    heart.style.fontSize = (Math.random() * 20 + 15) + "px";
    heart.style.pointerEvents = "none";
    heart.style.zIndex = 9999;

    heart.style.animation = `fly ${3 + Math.random() * 2}s linear forwards`;

    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 5000);
  }

  const style = document.createElement("style");
  style.innerHTML = `
  @keyframes fly {
    to {
      transform: translateY(-300px) translateX(${Math.random() * 200 - 100}px);
      opacity: 0;
    }
  }`;
  document.head.appendChild(style);
}