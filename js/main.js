document.addEventListener('DOMContentLoaded', () => {
  // 1. Toggle menu trên thiết bị di động
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  // 2. Xử lý form góp ý trên GitHub Pages (chạy phía trình duyệt)
  const feedbackForm = document.getElementById('feedbackForm');
  const feedbackResult = document.getElementById('feedbackResult');

  if (feedbackForm && feedbackResult) {
    feedbackForm.addEventListener('submit', (e) => {
      e.preventDefault();

      if (!feedbackForm.checkValidity()) {
        feedbackForm.reportValidity();
        return;
      }

      const hoTen = document.getElementById('hoTen')?.value.trim() || '';
      const lopHoc = document.getElementById('lopHoc')?.value.trim() || '';
      const congCuSelect = document.getElementById('congCuBoSung');
      const tenCongCu = congCuSelect?.options[congCuSelect.selectedIndex]?.text || '';
      const haiLong = document.querySelector('input[name="haiLong"]:checked')?.value || '5';

      feedbackResult.className = 'result-box show';
      feedbackResult.innerHTML = `
        Đã ghi nhận góp ý từ sinh viên <strong>${hoTen}</strong> (lớp <strong>${lopHoc}</strong>)
        với mức đánh giá <strong>${haiLong} ★</strong> và đề xuất công cụ: <strong>${tenCongCu}</strong>.
      `;
      feedbackForm.reset();
    });
  }

  // 3. Tính Định luật Ohm & Công suất (nếu có trên trang)
  const ohmForm = document.getElementById('ohmForm');
  const ohmResult = document.getElementById('ohmResult');
  const ohmError = document.getElementById('ohmError');

  if (ohmForm && ohmResult && ohmError) {
    ohmForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const uVal = parseFloat(document.getElementById('dienAp')?.value);
      const rVal = parseFloat(document.getElementById('dienTro')?.value);

      ohmResult.classList.remove('show');
      ohmError.classList.remove('show');

      if (Number.isNaN(uVal) || Number.isNaN(rVal) || uVal <= 0 || rVal <= 0) {
        ohmError.textContent = 'Vui lòng nhập điện áp U (V) và điện trở R (Ω) lớn hơn 0.';
        ohmError.classList.add('show');
        return;
      }

      const currentI = uVal / rVal;
      const powerP = uVal * currentI;

      ohmResult.innerHTML = `
        Dòng điện <strong>I = ${currentI.toFixed(4)} A</strong> (${(currentI * 1000).toFixed(2)} mA) —
        Công suất <strong>P = ${powerP.toFixed(4)} W</strong> (${(powerP * 1000).toFixed(2)} mW).
      `;
      ohmResult.classList.add('show');
    });
  }

  // 4. Tính điện trở 4 vạch màu (nếu có trên trang)
  const bandForm = document.getElementById('resistor4Form');
  const bandResult = document.getElementById('resistor4Result');

  if (bandForm && bandResult) {
    const formatResistance = (ohms) => {
      if (ohms >= 1e6) return `${(ohms / 1e6).toFixed(2).replace(/\.00$/, '')} MΩ`;
      if (ohms >= 1e3) return `${(ohms / 1e3).toFixed(2).replace(/\.00$/, '')} kΩ`;
      return `${ohms.toFixed(2).replace(/\.00$/, '')} Ω`;
    };

    bandForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const d1 = parseInt(document.getElementById('band1')?.value, 10);
      const d2 = parseInt(document.getElementById('band2')?.value, 10);
      const mult = parseFloat(document.getElementById('band3')?.value);
      const tol = document.getElementById('band4')?.value || '±5%';

      if ([d1, d2].some(Number.isNaN) || Number.isNaN(mult)) return;

      const totalOhms = (d1 * 10 + d2) * mult;
      bandResult.className = 'result-box show';
      bandResult.innerHTML = `Giá trị điện trở: <strong>${formatResistance(totalOhms)}</strong> (${tol})`;
    });
  }
});
