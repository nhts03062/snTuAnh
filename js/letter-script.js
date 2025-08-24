document.addEventListener("DOMContentLoaded", function () {
  // Các elements
  const envelope = document.getElementById("envelope");

  // Hiệu ứng confetti khi trang load
  createWelcomeConfetti();

  // Xử lý click vào phong bì - chuyển sang trang nội dung thư
  envelope.addEventListener("click", function () {
    if (!envelope.classList.contains("open")) {
      openEnvelope();
    }
  });

  function openEnvelope() {
    // Thêm class để mở phong bì
    envelope.classList.add("open");

    // Hiệu ứng âm thanh
    playEnvelopeSound();

    // Hiệu ứng confetti khi mở phong bì
    createEnvelopeConfetti();

    // Chuyển sang trang nội dung thư sau khi mở phong bì
    setTimeout(() => {
      window.location.href = "letter-content.html";
    }, 1500);
  }

  function playEnvelopeSound() {
    try {
      const audioContext = new (window.AudioContext ||
        window.webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      // Âm thanh mở phong bì
      oscillator.frequency.setValueAtTime(600, audioContext.currentTime);
      oscillator.frequency.setValueAtTime(800, audioContext.currentTime + 0.1);
      oscillator.frequency.setValueAtTime(1000, audioContext.currentTime + 0.2);
      oscillator.frequency.setValueAtTime(1200, audioContext.currentTime + 0.3);

      gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(
        0.01,
        audioContext.currentTime + 0.4
      );

      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.4);
    } catch (e) {
      console.log("Không thể phát âm thanh");
    }
  }

  function createWelcomeConfetti() {
    // Confetti chào mừng khi trang load
    for (let i = 0; i < 40; i++) {
      setTimeout(() => {
        createConfettiParticle("welcome");
      }, i * 80);
    }
  }

  function createEnvelopeConfetti() {
    // Confetti khi mở phong bì
    for (let i = 0; i < 50; i++) {
      setTimeout(() => {
        createConfettiParticle("envelope");
      }, i * 60);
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
        size = Math.random() * 8 + 6;
        shape = Math.random() > 0.5 ? "50%" : "0";
        animation = "confettiFall 5s linear forwards";
        break;
      case "envelope":
        size = Math.random() * 10 + 8;
        shape = Math.random() > 0.3 ? "50%" : "0";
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

    document.body.appendChild(confetti);

    // Xóa confetti sau khi animation kết thúc
    const duration = type === "welcome" ? 5000 : 4000;
    setTimeout(() => {
      if (confetti.parentNode) {
        document.body.removeChild(confetti);
      }
    }, duration);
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

  // Thêm CSS animation cho confetti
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
  `;
  document.head.appendChild(style);

  // Thêm hiệu ứng hover cho phong bì
  envelope.addEventListener("mouseenter", function () {
    if (!this.classList.contains("open")) {
      this.style.transform = "scale(1.08) rotateY(5deg)";
    }
  });

  envelope.addEventListener("mouseleave", function () {
    if (!this.classList.contains("open")) {
      this.style.transform = "scale(1) rotateY(0deg)";
    }
  });

  // Thêm hiệu ứng click ripple
  envelope.addEventListener("click", function (e) {
    if (!this.classList.contains("open")) {
      createRippleEffect(e, this);
    }
  });

  function createRippleEffect(e, element) {
    const ripple = document.createElement("div");
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    ripple.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size}px;
      left: ${x}px;
      top: ${y}px;
      background: rgba(255, 255, 255, 0.6);
      border-radius: 50%;
      transform: scale(0);
      animation: ripple 0.6s linear;
      pointer-events: none;
      z-index: 1000;
    `;

    element.appendChild(ripple);

    setTimeout(() => {
      if (ripple.parentNode) {
        ripple.parentNode.removeChild(ripple);
      }
    }, 600);
  }

  // Thêm CSS cho ripple effect
  const rippleStyle = document.createElement("style");
  rippleStyle.textContent = `
    @keyframes ripple {
      to {
        transform: scale(2);
        opacity: 0;
      }
    }
  `;
  document.head.appendChild(rippleStyle);
});

// Hàm quay lại trang chính
function goBack() {
  window.history.back();
}
