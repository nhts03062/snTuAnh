document.addEventListener("DOMContentLoaded", function () {
  // Hiệu ứng confetti khi trang load
  createWelcomeConfetti();

  // Thêm event listener cho cả 2 hộp quà
  const gift1 = document.getElementById("gift1");
  const gift2 = document.getElementById("gift2");

  if (gift1) {
    gift1.addEventListener("click", () => openGift(1));
  }

  if (gift2) {
    gift2.addEventListener("click", () => openGift(2));
  }
});

function createWelcomeConfetti() {
  // Confetti chào mừng khi trang load
  for (let i = 0; i < 60; i++) {
    setTimeout(() => {
      createConfettiParticle("welcome");
    }, i * 50);
  }
}

function createConfettiParticle(type) {
  const confetti = document.createElement("div");
  confetti.style.position = "fixed";
  confetti.style.left = Math.random() * window.innerWidth + "px";
  confetti.style.top = "-20px";

  // Kích thước và hình dạng khác nhau theo loại
  let size, shape, animation;
  switch (type) {
    case "welcome":
      size = Math.random() * 12 + 10;
      shape = Math.random() > 0.2 ? "50%" : "0";
      animation = "confettiFall 6s linear forwards";
      break;
  }

  confetti.style.width = size + "px";
  confetti.style.height = size + "px";
  confetti.style.backgroundColor = getRandomColor();
  confetti.style.borderRadius = shape;
  confetti.style.pointerEvents = "none";
  confetti.style.zIndex = "1000";
  confetti.style.animation = animation;

  // Thêm emoji cho confetti đặc biệt
  if (Math.random() > 0.7) {
    confetti.style.fontSize = size - 2 + "px";
    confetti.style.display = "flex";
    confetti.style.alignItems = "center";
    confetti.style.justifyContent = "center";
    confetti.textContent = getRandomEmoji();
    confetti.style.backgroundColor = "transparent";
  }

  document.body.appendChild(confetti);

  // Xóa confetti sau khi animation kết thúc
  setTimeout(() => {
    if (confetti.parentNode) {
      document.body.removeChild(confetti);
    }
  }, 6000);
}

function getRandomColor() {
  const colors = [
    "#ff6b9d",
    "#4ecdc4",
    "#45b7d1",
    "#96ceb4",
    "#feca57",
    "#ff9ff3",
    "#54a0ff",
    "#5f27cd",
    "#ff9ff3",
    "#00d2d3",
    "#ff9f43",
    "#10ac84",
  ];
  return colors[Math.floor(Math.random() * colors.length)];
}

function getRandomEmoji() {
  const emojis = ["✨", "💎", "🌟", "💖", "🎉", "🎊", "🌸", "💕", "💫", "⭐"];
  return emojis[Math.floor(Math.random() * colors.length)];
}

function openGift(giftNumber) {
  // Tạo hiệu ứng confetti đặc biệt khi mở quà
  createGiftOpenConfetti();

  // Thêm hiệu ứng rung cho hộp quà được click
  const giftBox = document.querySelector(`#gift${giftNumber} .gift-box`);
  if (giftBox) {
    giftBox.style.animation = "giftShake 0.5s ease-in-out";
    setTimeout(() => {
      giftBox.style.animation = "";
    }, 500);
  }

  // Hiển thị thông báo mở quà
  setTimeout(() => {
    showGiftMessage(giftNumber);
  }, 1000);
}

function createGiftOpenConfetti() {
  // Confetti đặc biệt khi mở quà
  for (let i = 0; i < 80; i++) {
    setTimeout(() => {
      createConfettiParticle("giftOpen");
    }, i * 40);
  }
}

function showGiftMessage(giftNumber) {
  // Tạo thông báo mở quà
  const message = document.createElement("div");
  message.className = "gift-open-message";

  // Nội dung khác nhau cho từng hộp quà
  let title, content;
  if (giftNumber === 1) {
    title = "❌ Lỗi không load được";
    content = "Xin vui lòng chọn lại !!!";
  } else {
    title = `🎉 Hộp quà ${giftNumber} đã được mở!`;
    content = "Đáp án chính xác nên em có chả anh và Kim Ngư Thần Nữ 💝";
  }

  message.innerHTML = `
    <div class="message-content">
      <h2>${title}</h2>
      <p>${content}</p>
      <button onclick="this.parentElement.parentElement.remove()">Đóng</button>
    </div>
  `;

  // Thêm CSS cho thông báo
  message.style.cssText = `
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: rgba(255, 255, 255, 0.95);
    padding: 30px;
    border-radius: 20px;
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
    z-index: 10000;
    text-align: center;
    backdrop-filter: blur(10px);
    border: 3px solid rgba(255, 255, 255, 0.4);
  `;

  message.querySelector("h2").style.cssText = `
    color: #d63031;
    margin-bottom: 15px;
    font-size: 1.5rem;
  `;

  message.querySelector("p").style.cssText = `
    color: #2d3436;
    margin-bottom: 20px;
    font-size: 1.1rem;
  `;

  message.querySelector("button").style.cssText = `
    background: linear-gradient(135deg, #ff6b9d, #4ecdc4);
    color: white;
    border: none;
    padding: 10px 20px;
    border-radius: 15px;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
  `;

  document.body.appendChild(message);
}

// Thêm CSS animation cho confetti và các hiệu ứng mới
const style = document.createElement("style");
style.textContent = `
  @keyframes confettiFall {
    0% {
      transform: translateY(-20px) rotate(0deg) scale(1);
      opacity: 1;
    }
    50% {
      transform: translateY(50vh) rotate(180deg) scale(1.2);
      opacity: 0.8;
    }
    100% {
      transform: translateY(100vh) rotate(720deg) scale(0.5);
      opacity: 0;
    }
  }
  
  @keyframes giftShake {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-5px); }
    75% { transform: translateX(5px); }
  }
`;
document.head.appendChild(style);

// Hàm quay lại trang chính
function goBack() {
  window.history.back();
}
