document.addEventListener("DOMContentLoaded", function () {
  // 1. Điều khiển menu thu gọn ☰ trên điện thoại
  const menuBtn = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  if (menuBtn && mainNav) {
    menuBtn.addEventListener("click", function () {
      mainNav.classList.toggle("open");
      const isExpanded = mainNav.classList.contains("open");
      menuBtn.setAttribute("aria-expanded", isExpanded ? "true" : "false");
    });
  }

  // 2. Chức năng chính Đề 3: Tính định luật Ohm (I = U / R và P = U * I)
  const ohmForm = document.getElementById("ohmForm");
  if (ohmForm) {
    const inputU = document.getElementById("dienApU");
    const inputR = document.getElementById("dienTroR");
    const errorBox = document.getElementById("ohmError");
    const resultBox = document.getElementById("ohmResult");
    const outI = document.getElementById("ketQuaI");
    const outP = document.getElementById("ketQuaP");

    ohmForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const rawU = inputU.value.trim();
      const rawR = inputR.value.trim();

      // Ẩn thông báo cũ trước khi kiểm tra
      errorBox.classList.remove("show");
      resultBox.classList.remove("show");

      // Kiểm tra bỏ trống hoặc không phải số
      if (rawU === "" || rawR === "" || isNaN(Number(rawU)) || isNaN(Number(rawR))) {
        errorBox.textContent = "Lỗi: Vui lòng nhập đầy đủ giá trị số hợp lệ cho cả U và R.";
        errorBox.classList.add("show");
        return;
      }

      const u = Number(rawU);
      const r = Number(rawR);

      // Kiểm tra R bằng 0 hoặc âm
      if (r === 0) {
        errorBox.textContent = "Lỗi: Điện trở R không được bằng 0 (không thể chia cho 0).";
        errorBox.classList.add("show");
        return;
      }

      if (r < 0) {
        errorBox.textContent = "Lỗi: Điện trở R phải là số dương lớn hơn 0.";
        errorBox.classList.add("show");
        return;
      }

      // Tính toán I = U / R và P = U * I
      const i = u / r;
      const p = u * i;

      outI.textContent = i.toFixed(4) + " A (" + (i * 1000).toFixed(2) + " mA)";
      outP.textContent = p.toFixed(4) + " W (" + (p * 1000).toFixed(2) + " mW)";
      resultBox.classList.add("show");
    });
  }

  // 3. Mở rộng (điểm cộng): Tính giá trị điện trở 4 vạch màu
  const bandForm = document.getElementById("resistor4BandForm");
  if (bandForm) {
    const b1 = document.getElementById("band1");
    const b2 = document.getElementById("band2");
    const mul = document.getElementById("multiplier");
    const tol = document.getElementById("tolerance");
    const bandResult = document.getElementById("bandResult");

    function formatOhm(value) {
      if (value >= 1000000) {
        return (value / 1000000).toFixed(2).replace(/\.00$/, "") + " MΩ";
      }
      if (value >= 1000) {
        return (value / 1000).toFixed(2).replace(/\.00$/, "") + " kΩ";
      }
      return value.toFixed(2).replace(/\.00$/, "") + " Ω";
    }

    bandForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const d1 = Number(b1.value);
      const d2 = Number(b2.value);
      const m = Number(mul.value);
      const t = tol.value;

      const resistance = (d1 * 10 + d2) * m;
      bandResult.textContent = "Giá trị điện trở: " + formatOhm(resistance) + " " + t;
      bandResult.classList.add("show");
    });
  }
});