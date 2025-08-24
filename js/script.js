document.addEventListener("DOMContentLoaded", function () {
  const lockItems = document.querySelectorAll(".lock-item");
  let unlockedCount = 0;

  // Sử dụng cấu hình từ config.js
  const lockQuestions = {
    1: {
      question: BIRTHDAY_CONFIG.questions[1].question,
      password: BIRTHDAY_CONFIG.birthday,
      hint: BIRTHDAY_CONFIG.questions[1].hint,
    },
    2: {
      question: BIRTHDAY_CONFIG.questions[2].question,
      password: "14/07/2025", // Mật khẩu riêng cho ổ khóa 2
      hint: BIRTHDAY_CONFIG.questions[2].hint,
    },
    3: {
      question: BIRTHDAY_CONFIG.questions[3].question,
      password: "23/08/2011", // Mật khẩu riêng cho ổ khóa 3
      hint: BIRTHDAY_CONFIG.questions[3].hint,
    },
  };

  lockItems.forEach((lockItem, index) => {
    lockItem.addEventListener("click", function () {
      if (!this.classList.contains("unlocked")) {
        const lockNumber = index + 1;
        showQuestionModal(lockNumber);
      }
    });
  });

  function showQuestionModal(lockNumber) {
    const questionData = lockQuestions[lockNumber];

    // Tạo modal câu hỏi với 8 ô input riêng biệt
    const modal = document.createElement("div");
    modal.className = "question-modal";
    modal.innerHTML = `
      <div class="modal-content">
        <div class="modal-header">
          <h3>🔓 Mở Ổ Khóa ${lockNumber}</h3>
          <button class="close-btn">&times;</button>
        </div>
        <div class="modal-body">
          <p class="question">${questionData.question}</p>
          <div class="password-inputs">
            <input type="text" class="date-input" maxlength="2" placeholder="dd" data-index="0">
            <span class="date-separator">/</span>
            <input type="text" class="date-input" maxlength="2" placeholder="mm" data-index="1">
            <span class="date-separator">/</span>
            <input type="text" class="date-input" maxlength="4" placeholder="yyyy" data-index="2">
          </div>
          <p class="hint">💡 ${questionData.hint}</p>
          <div class="modal-buttons">
            <button class="submit-btn">Mở Khóa</button>
            <button class="cancel-btn">Hủy</button>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(modal);

    // Xử lý sự kiện
    const closeBtn = modal.querySelector(".close-btn");
    const cancelBtn = modal.querySelector(".cancel-btn");
    const submitBtn = modal.querySelector(".submit-btn");
    const dateInputs = modal.querySelectorAll(".date-input");

    closeBtn.addEventListener("click", () => removeModal(modal));
    cancelBtn.addEventListener("click", () => removeModal(modal));

    submitBtn.addEventListener("click", () => {
      const input = getPasswordFromInputs(dateInputs);
      if (validatePassword(input, questionData.password)) {
        removeModal(modal);
        unlockLock(lockNumber);
      } else {
        showError(dateInputs);
      }
    });

    // Xử lý input cho từng ô
    dateInputs.forEach((input, index) => {
      // Chỉ cho phép nhập số
      input.addEventListener("input", (e) => {
        e.target.value = e.target.value.replace(/[^0-9]/g, "");

        // Tự động chuyển sang ô tiếp theo
        if (e.target.value.length === e.target.maxLength) {
          if (index < dateInputs.length - 1) {
            dateInputs[index + 1].focus();
          }
        }
      });

      // Xử lý phím Backspace để quay lại ô trước
      input.addEventListener("keydown", (e) => {
        if (e.key === "Backspace" && e.target.value.length === 0 && index > 0) {
          dateInputs[index - 1].focus();
        }
      });

      // Enter key để submit
      input.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
          submitBtn.click();
        }
      });
    });

    // Focus vào ô đầu tiên
    setTimeout(() => dateInputs[0].focus(), 100);
  }

  function getPasswordFromInputs(dateInputs) {
    const day = dateInputs[0].value.padStart(2, "0");
    const month = dateInputs[1].value.padStart(2, "0");
    const year = dateInputs[2].value.padStart(4, "0");
    return `${day}/${month}/${year}`;
  }

  function validatePassword(input, correctPassword) {
    // Kiểm tra định dạng dd/mm/yyyy
    const dateRegex = /^(\d{2})\/(\d{2})\/(\d{4})$/;
    if (!dateRegex.test(input)) {
      return false;
    }

    // Kiểm tra ngày hợp lệ
    const [, day, month, year] = input.match(dateRegex);
    const date = new Date(year, month - 1, day);

    if (
      date.getDate() != day ||
      date.getMonth() != month - 1 ||
      date.getFullYear() != year
    ) {
      return false;
    }

    return input === correctPassword;
  }

  function showError(dateInputs) {
    // Hiệu ứng shake cho tất cả input
    dateInputs.forEach((input) => {
      input.style.borderColor = "#ff4757";
      input.style.animation = "shake 0.5s ease";
    });

    setTimeout(() => {
      dateInputs.forEach((input) => {
        input.style.borderColor = "#ddd";
        input.style.animation = "";
      });
    }, 500);

    // Lấy số thứ tự ổ khóa từ modal
    const modalHeader = dateInputs[0]
      .closest(".modal-content")
      .querySelector(".modal-header h3");
    const lockNumber = modalHeader.textContent.match(/\d+/)[0];

    // Hiển thị thông báo lỗi tùy chỉnh
    const errorMsg = document.createElement("div");
    errorMsg.className = "error-message";
    errorMsg.textContent =
      BIRTHDAY_CONFIG.errorMessages[lockNumber] ||
      "❌ Mật khẩu không đúng! Hãy thử lại.";
    errorMsg.style.cssText = `
      color: #ff4757;
      font-size: 0.9rem;
      margin-top: 10px;
      text-align: center;
    `;

    const modalBody = dateInputs[0].closest(".modal-body");
    const existingError = modalBody.querySelector(".error-message");
    if (existingError) {
      existingError.remove();
    }
    modalBody.appendChild(errorMsg);

    setTimeout(() => {
      if (errorMsg.parentNode) {
        errorMsg.remove();
      }
    }, 3000);
  }

  function removeModal(modal) {
    modal.style.animation = "fadeOut 0.3s ease";
    setTimeout(() => {
      if (modal.parentNode) {
        modal.parentNode.removeChild(modal);
      }
    }, 300);
  }

  function unlockLock(lockNumber) {
    const lockItem = document.querySelector(`[data-lock="${lockNumber}"]`);
    lockItem.classList.add("unlocked");

    // Hiệu ứng âm thanh
    playUnlockSound();

    // Hiệu ứng confetti
    createConfetti(lockItem);

    // Cập nhật số lượng ổ khóa đã mở
    unlockedCount++;

    // Hiển thị thông báo
    showUnlockMessage(lockNumber);

    // Kiểm tra nếu đã mở hết ổ khóa
    if (unlockedCount === 3) {
      setTimeout(() => {
        showFinalUnlockButton();
      }, 1000);
    }
  }

  function playUnlockSound() {
    try {
      const audioContext = new (window.AudioContext ||
        window.webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
      oscillator.frequency.setValueAtTime(1000, audioContext.currentTime + 0.1);
      oscillator.frequency.setValueAtTime(1200, audioContext.currentTime + 0.2);

      gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(
        0.01,
        audioContext.currentTime + 0.3
      );

      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.3);
    } catch (e) {
      console.log("Không thể phát âm thanh");
    }
  }

  function createConfetti(element) {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    for (let i = 0; i < 20; i++) {
      setTimeout(() => {
        const confetti = document.createElement("div");
        confetti.style.position = "fixed";
        confetti.style.left = centerX + "px";
        confetti.style.top = centerY + "px";
        confetti.style.width = "8px";
        confetti.style.height = "8px";
        confetti.style.backgroundColor = getRandomColor();
        confetti.style.borderRadius = "50%";
        confetti.style.pointerEvents = "none";
        confetti.style.zIndex = "1000";

        document.body.appendChild(confetti);

        const angle = Math.random() * Math.PI * 2;
        const velocity = 2 + Math.random() * 3;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;

        let posX = centerX;
        let posY = centerY;
        let opacity = 1;

        function animateConfetti() {
          posX += vx;
          posY += vy;
          opacity -= 0.02;

          confetti.style.left = posX + "px";
          confetti.style.top = posY + "px";
          confetti.style.opacity = opacity;

          if (opacity > 0) {
            requestAnimationFrame(animateConfetti);
          } else {
            document.body.removeChild(confetti);
          }
        }

        animateConfetti();
      }, i * 50);
    }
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
    ];
    return colors[Math.floor(Math.random() * colors.length)];
  }

  function showUnlockMessage(lockNumber) {
    const message = document.createElement("div");
    message.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: linear-gradient(135deg, #ff6b9d, #4ecdc4);
      color: white;
      padding: 15px 25px;
      border-radius: 25px;
      font-weight: 600;
      box-shadow: 0 10px 20px rgba(0,0,0,0.2);
      z-index: 1001;
      animation: slideIn 0.5s ease;
    `;
    message.textContent = BIRTHDAY_CONFIG.unlockMessages[lockNumber];

    document.body.appendChild(message);

    setTimeout(() => {
      message.style.animation = "slideOut 0.5s ease";
      setTimeout(() => {
        if (message.parentNode) {
          document.body.removeChild(message);
        }
      }, 500);
    }, 2000);
  }

  // Hàm này không còn sử dụng - đã thay thế bằng showFinalUnlockButton
  /*
  function showAllUnlockedMessage() {
    const message = document.createElement("div");
    message.style.cssText = `
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      background: rgba(0,0,0,0.9);
      color: white;
      padding: 30px 50px;
      border-radius: 20px;
      font-size: 1.5rem;
      font-weight: 600;
      text-align: center;
      z-index: 1002;
      animation: fadeIn 0.5s ease;
    `;
    message.innerHTML = `
      ${BIRTHDAY_CONFIG.allUnlockedMessage.title}<br>
      ${BIRTHDAY_CONFIG.allUnlockedMessage.message}<br>
      <small style="font-size: 1rem; opacity: 0.8;">${BIRTHDAY_CONFIG.allUnlockedMessage.subtitle}</small>
    `;

    document.body.appendChild(message);

    setTimeout(() => {
      message.style.animation = "fadeOut 0.5s ease";
      setTimeout(() => {
        if (message.parentNode) {
          document.body.removeChild(message);
        }
      }, 500);
    }, 3000);

    // Hiển thị nút mở khóa cuối cùng
    setTimeout(() => {
      showFinalUnlockButton();
    }, 3500);
  }
  */

  function showFinalUnlockButton() {
    const finalUnlockContainer = document.getElementById(
      "finalUnlockContainer"
    );
    if (finalUnlockContainer) {
      finalUnlockContainer.style.display = "block";

      // Thêm hiệu ứng confetti đặc biệt
      createSpecialConfetti();

      // Thêm sự kiện click cho nút
      const finalUnlockButton = document.getElementById("finalUnlockButton");
      if (finalUnlockButton) {
        finalUnlockButton.addEventListener("click", handleFinalUnlock);
      }
    }
  }

  function handleFinalUnlock() {
    // Hiệu ứng đặc biệt khi click nút
    const button = document.getElementById("finalUnlockButton");
    button.style.transform = "scale(0.95)";
    button.style.background = "linear-gradient(135deg, #ffd700, #ffed4e)";

    setTimeout(() => {
      button.style.transform = "scale(1)";
      button.style.background =
        "linear-gradient(135deg, #ff6b9d, #4ecdc4, #45b7d1)";
    }, 200);

    // Chuyển sang trang thư mới
    setTimeout(() => {
      window.location.href = "html/letter.html";
    }, 500);
  }

  function showSpecialReward() {
    const rewardMessage = document.createElement("div");
    rewardMessage.style.cssText = `
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      background: linear-gradient(135deg, #ff6b9d, #4ecdc4);
      color: white;
      padding: 40px 60px;
      border-radius: 25px;
      font-size: 1.8rem;
      font-weight: 700;
      text-align: center;
      z-index: 1003;
      animation: rewardAppear 0.8s ease;
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
    `;
    rewardMessage.innerHTML = `
      🎁🎉🎊<br>
      <span style="font-size: 1.4rem; display: block; margin-top: 15px;">
        Chúc mừng! Bạn đã hoàn thành tất cả thử thách!
      </span>
      <span style="font-size: 1.2rem; display: block; margin-top: 20px; opacity: 0.9;">
        Phần thưởng đặc biệt đang được chuẩn bị...
      </span>
    `;

    document.body.appendChild(rewardMessage);

    // Hiệu ứng confetti đặc biệt
    createMassiveConfetti();

    // Tự động ẩn sau 5 giây
    setTimeout(() => {
      rewardMessage.style.animation = "rewardDisappear 0.8s ease";
      setTimeout(() => {
        if (rewardMessage.parentNode) {
          document.body.removeChild(rewardMessage);
        }
      }, 800);
    }, 5000);
  }

  function createSpecialConfetti() {
    // Tạo confetti đặc biệt khi hiện nút
    for (let i = 0; i < 50; i++) {
      setTimeout(() => {
        const confetti = document.createElement("div");
        confetti.style.position = "fixed";
        confetti.style.left = Math.random() * window.innerWidth + "px";
        confetti.style.top = "-20px";
        confetti.style.width = "12px";
        confetti.style.height = "12px";
        confetti.style.backgroundColor = getRandomColor();
        confetti.style.borderRadius = "50%";
        confetti.style.pointerEvents = "none";
        confetti.style.zIndex = "1000";
        confetti.style.animation = "specialConfettiFall 4s linear forwards";

        document.body.appendChild(confetti);

        setTimeout(() => {
          if (confetti.parentNode) {
            document.body.removeChild(confetti);
          }
        }, 4000);
      }, i * 100);
    }
  }

  function createMassiveConfetti() {
    // Tạo confetti khổng lồ khi click nút cuối
    for (let i = 0; i < 100; i++) {
      setTimeout(() => {
        const confetti = document.createElement("div");
        confetti.style.position = "fixed";
        confetti.style.left = Math.random() * window.innerWidth + "px";
        confetti.style.top = "-30px";
        confetti.style.width = Math.random() * 15 + 8 + "px";
        confetti.style.height = Math.random() * 15 + 8 + "px";
        confetti.style.backgroundColor = getRandomColor();
        confetti.style.borderRadius = Math.random() > 0.5 ? "50%" : "0";
        confetti.style.pointerEvents = "none";
        confetti.style.zIndex = "1000";
        confetti.style.animation = "massiveConfettiFall 6s linear forwards";

        document.body.appendChild(confetti);

        setTimeout(() => {
          if (confetti.parentNode) {
            document.body.removeChild(confetti);
          }
        }, 6000);
      }, i * 50);
    }
  }

  // Thêm CSS animations và styles
  const style = document.createElement("style");
  style.textContent = `
    .question-modal {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.7);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 10000;
      animation: fadeIn 0.3s ease;
    }
    
    .modal-content {
      background: white;
      border-radius: 20px;
      padding: 0;
      max-width: 500px;
      width: 90%;
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
      animation: slideIn 0.3s ease;
    }
    
    .modal-header {
      background: linear-gradient(135deg, #ff6b9d, #4ecdc4);
      color: white;
      padding: 20px;
      border-radius: 20px 20px 0 0;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    
    .modal-header h3 {
      margin: 0;
      font-size: 1.5rem;
    }
    
    .close-btn {
      background: none;
      border: none;
      color: white;
      font-size: 2rem;
      cursor: pointer;
      padding: 0;
      width: 30px;
      height: 30px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 50%;
      transition: background 0.3s ease;
    }
    
    .close-btn:hover {
      background: rgba(255, 255, 255, 0.2);
    }
    
    .modal-body {
      padding: 30px;
      text-align: center;
    }
    
    .question {
      font-size: 1.2rem;
      margin-bottom: 20px;
      color: #333;
      font-weight: 500;
    }
    
    .password-inputs {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      margin-bottom: 20px;
    }
    
    .date-input {
      width: 60px;
      height: 60px;
      padding: 15px;
      border: 2px solid #ddd;
      border-radius: 15px;
      font-size: 1.2rem;
      text-align: center;
      transition: all 0.3s ease;
      background: #f8f9fa;
    }
    
    .date-input:focus {
      outline: none;
      border-color: #4ecdc4;
      background: white;
      transform: scale(1.05);
      box-shadow: 0 5px 15px rgba(78, 205, 196, 0.3);
    }
    
    .date-input:nth-child(1) {
      width: 60px; /* dd */
    }
    
    .date-input:nth-child(3) {
      width: 60px; /* mm */
    }
    
    .date-input:nth-child(5) {
      width: 80px; /* yyyy */
    }
    
    .date-separator {
      font-size: 1.5rem;
      color: #666;
      font-weight: 600;
      margin: 0 5px;
    }
    
    .hint {
      color: #666;
      font-size: 0.9rem;
      margin-bottom: 25px;
      font-style: italic;
    }
    
    .modal-buttons {
      display: flex;
      gap: 15px;
      justify-content: center;
    }
    
    .submit-btn, .cancel-btn {
      padding: 12px 25px;
      border: none;
      border-radius: 25px;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      transition: transform 0.3s ease;
    }
    
    .submit-btn {
      background: linear-gradient(135deg, #4ecdc4, #44a08d);
      color: white;
    }
    
    .cancel-btn {
      background: #f1f2f6;
      color: #333;
    }
    
    .submit-btn:hover, .cancel-btn:hover {
      transform: translateY(-2px);
    }
    
    @keyframes slideIn {
      from { transform: translateX(100%); opacity: 0; }
      to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
      from { transform: translateX(0); opacity: 1; }
      to { transform: translateX(100%); opacity: 0; }
    }
    
    @keyframes fadeIn {
      from { opacity: 0; transform: scale(0.8); }
      to { opacity: 1; transform: scale(1); }
    }
    
    @keyframes fadeOut {
      from { opacity: 1; transform: scale(1); }
      to { opacity: 0; transform: scale(0.8); }
    }
    
    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      25% { transform: translateX(-5px); }
      75% { transform: translateX(5px); }
    }
    
    /* Responsive */
    @media (max-width: 768px) {
      .modal-content {
        width: 95%;
        margin: 20px;
      }
      
      .modal-body {
        padding: 20px;
      }
      
      .password-inputs {
        gap: 8px;
      }
      
      .date-input {
        width: 50px;
        height: 50px;
        font-size: 1rem;
        padding: 12px;
      }
      
      .date-input:nth-child(5) {
        width: 70px;
      }
      
      .modal-buttons {
        flex-direction: column;
      }
    }
  `;
  document.head.appendChild(style);

  // Thêm hiệu ứng hover cho các ổ khóa
  lockItems.forEach((lockItem) => {
    lockItem.addEventListener("mouseenter", function () {
      if (!this.classList.contains("unlocked")) {
        this.style.transform = "translateY(-15px) scale(1.05)";
      }
    });

    lockItem.addEventListener("mouseleave", function () {
      if (!this.classList.contains("unlocked")) {
        this.style.transform = "translateY(0) scale(1)";
      }
    });
  });
});
