document.addEventListener("DOMContentLoaded", function () {
  console.log("DOM đã load xong"); // Debug log

  // Hiệu ứng confetti khi trang load
  createWelcomeConfetti();

  // Thêm hiệu ứng typing cho nội dung thư
  console.log("Sẽ gọi addTypingEffect sau 2 giây"); // Debug log
  setTimeout(() => {
    console.log("Gọi addTypingEffect"); // Debug log
    addTypingEffect();
  }, 2000); // Tăng delay lên 2 giây để đảm bảo DOM load hoàn toàn

  // Thêm hiệu ứng sparkle cho tiêu đề
  setTimeout(() => {
    addTitleSparkles();
  }, 1500);
});

function addTitleSparkles() {
  const title = document.querySelector("h1");
  if (title) {
    for (let i = 0; i < 8; i++) {
      setTimeout(() => {
        const sparkle = document.createElement("span");
        sparkle.className = "title-sparkle";
        sparkle.textContent = "✨";
        sparkle.style.cssText = `
                    position: absolute;
                    font-size: 1.5rem;
                    animation: titleSparkle 2s ease-out forwards;
                    pointer-events: none;
                    z-index: 1000;
                `;

        // Vị trí ngẫu nhiên xung quanh tiêu đề
        const rect = title.getBoundingClientRect();
        const x = Math.random() * rect.width;
        const y = Math.random() * rect.height;

        sparkle.style.left = x + "px";
        sparkle.style.top = y + "px";

        title.style.position = "relative";
        title.appendChild(sparkle);

        setTimeout(() => {
          if (sparkle.parentNode) {
            sparkle.parentNode.removeChild(sparkle);
          }
        }, 2000);
      }, i * 200);
    }
  }
}

function createWelcomeConfetti() {
  // Confetti chào mừng khi trang load
  for (let i = 0; i < 80; i++) {
    setTimeout(() => {
      createConfettiParticle("welcome");
    }, i * 40);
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
    case "gift":
      size = Math.random() * 15 + 12;
      shape = Math.random() > 0.3 ? "50%" : "0";
      animation = "confettiFall 5s linear forwards";
      break;
    case "giftOpen":
      size = Math.random() * 18 + 15;
      shape = Math.random() > 0.4 ? "50%" : "0";
      animation = "confettiFall 4s linear forwards";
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
  return emojis[Math.floor(Math.random() * emojis.length)];
}

function addTypingEffect() {
  console.log("Bắt đầu tìm message element..."); // Debug log

  // Thử tìm element bằng nhiều cách
  let message = document.getElementById("messageText");
  if (!message) {
    message = document.querySelector(".message");
    console.log("Tìm bằng querySelector:", message); // Debug log
  }

  console.log("Tìm thấy message element:", message); // Debug log

  if (message) {
    const originalText = message.innerHTML;
    console.log("Original text length:", originalText.length); // Debug log
    console.log("Original text:", originalText.substring(0, 100) + "..."); // Debug log

    message.innerHTML = "";
    message.style.borderRight = "2px solid #d63031";
    message.classList.add("typing");
    console.log("Đã thêm class typing"); // Debug log

    let i = 0;
    const typeWriter = () => {
      if (i < originalText.length) {
        message.innerHTML += originalText.charAt(i);
        i++;
        setTimeout(typeWriter, 30);
      } else {
        message.style.borderRight = "none";
        console.log("Typing hoàn thành"); // Debug log
        // Hiện hộp quà sau khi typing xong
        setTimeout(() => {
          showGiftBox();
        }, 500);
      }
    };

    typeWriter();
  } else {
    console.error("Không tìm thấy element .message"); // Debug log
    // Thử tìm tất cả elements để debug
    const allElements = document.querySelectorAll("*");
    console.log("Tất cả elements:", allElements.length);
    const messageElements = document.querySelectorAll(".message, #messageText");
    console.log("Message elements:", messageElements);
  }
}

function showGiftBox() {
  const giftBox = document.querySelector(".gift-container");
  if (giftBox) {
    giftBox.style.display = "block";
    // Thêm hiệu ứng confetti khi hiện hộp quà
    createGiftConfetti();

    // Thêm event listener cho hộp quà
    giftBox.addEventListener("click", openGift);
  }
}

function openGift() {
  // Tạo hiệu ứng confetti đặc biệt khi mở quà
  createGiftOpenConfetti();

  // Chuyển sang trang gift.html sau 1 giây
  setTimeout(() => {
    window.location.href = "gift.html";
  }, 1000);
}

function createGiftConfetti() {
  // Confetti đặc biệt khi hiện hộp quà
  for (let i = 0; i < 60; i++) {
    setTimeout(() => {
      createConfettiParticle("gift");
    }, i * 50);
  }
}

function createGiftOpenConfetti() {
  // Confetti đặc biệt khi mở quà
  for (let i = 0; i < 100; i++) {
    setTimeout(() => {
      createConfettiParticle("giftOpen");
    }, i * 30);
  }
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

    @keyframes titleSparkle {
        0% {
            transform: scale(0) rotate(0deg);
            opacity: 0;
        }
        50% {
            transform: scale(1.2) rotate(180deg);
            opacity: 1;
        }
        100% {
            transform: scale(0) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Hàm quay lại trang chính
function goBack() {
  window.history.back();
}
