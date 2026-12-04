document.addEventListener('DOMContentLoaded', () => {
  // 1. Bật / tắt menu trên thiết bị di động
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  // 2. Xử lý form GÓP Ý (gop-y.html)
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
      const tenCongCu =
        congCuSelect?.options[congCuSelect.selectedIndex]?.text || '';
      const haiLong =
        document.querySelector('input[name="haiLong"]:checked')?.value || '5';

      feedbackResult.className = 'result-box show';
      feedbackResult.innerHTML = `
        Đã ghi nhận góp ý từ sinh viên <strong>${hoTen}</strong> (lớp <strong>${lopHoc}</strong>)
        — Mức đánh giá: <strong>${haiLong} ★</strong> — Đề xuất: <strong>${tenCongCu}</strong>.
      `;
      feedbackForm.reset();
    });
  }

  // 3. Tính ĐỊNH LUẬT OHM & CÔNG SUẤT (dinh-luat-ohm.html)
  const ohmForm = document.getElementById('ohmForm');
  const ohmResult = document.getElementById('ohmResult');
  const ohmError = document.getElementById('ohmError');

  if (ohmForm && ohmResult && ohmError) {
    ohmForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const uInput =
        document.getElementById('dienAp') ||
        document.getElementById('uValue') ||
        document.getElementById('voltage') ||
        document.getElementById('inputU') ||
        ohmForm.querySelector('input');

      const rInput =
        document.getElementById('dienTro') ||
        document.getElementById('rValue') ||
        document.getElementById('resistance') ||
        document.getElementById('inputR') ||
        ohmForm.querySelectorAll('input')[1];

      const uVal = parseFloat(uInput?.value);
      const rVal = parseFloat(rInput?.value);

      ohmResult.classList.remove('show');
      ohmError.classList.remove('show');

      if (
        Number.isNaN(uVal) ||
        Number.isNaN(rVal) ||
        uVal <= 0 ||
        rVal <= 0
      ) {
        ohmError.textContent =
          'Vui lòng nhập điện áp U (V) và điện trở R (Ω) là số lớn hơn 0.';
        ohmError.classList.add('show');
        return;
      }

      const currentI = uVal / rVal;
      const powerP = uVal * currentI;

      const formatCurrent = (amp) => {
        if (amp < 1) return `${amp.toFixed(4)} A (${(amp * 1000).toFixed(2)} mA)`;
        return `${amp.toFixed(4)} A`;
      };

      const formatPower = (watt) => {
        if (watt < 1) return `${watt.toFixed(4)} W (${(watt * 1000).toFixed(2)} mW)`;
        return `${watt.toFixed(4)} W`;
      };

      ohmResult.innerHTML = `
        <div>Dòng điện: <strong>I = ${formatCurrent(currentI)}</strong></div>
        <div>Công suất: <strong>P = ${formatPower(powerP)}</strong></div>
      `;
      ohmResult.classList.add('show');
    });
  }

  // 4. Tính ĐIỆN TRỞ 4 VẠCH MÀU (khớp đúng id của dien-tro.html: resistor4BandForm, band1, band2, multiplier, tolerance, bandResult)
  const bandForm =
    document.getElementById('resistor4BandForm') ||
    document.getElementById('resistor4Form');
  const bandResult =
    document.getElementById('bandResult') ||
    document.getElementById('resistor4Result');

  if (bandForm && bandResult) {
    const formatResistance = (ohms) => {
      if (ohms >= 1e6) {
        return `${(ohms / 1e6).toFixed(3).replace(/\.?0+$/, '')} MΩ`;
      }
      if (ohms >= 1e3) {
        return `${(ohms / 1e3).toFixed(3).replace(/\.?0+$/, '')} kΩ`;
      }
      return `${ohms.toFixed(3).replace(/\.?0+$/, '')} Ω`;
    };

    const parseToleranceRatio = (tolText) => {
      const match = tolText.match(/([\d.]+)\s*%/);
      return match ? parseFloat(match[1]) / 100 : 0.05;
    };

    bandForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const d1 = parseInt(document.getElementById('band1')?.value, 10);
      const d2 = parseInt(document.getElementById('band2')?.value, 10);
      const mult = parseFloat(
        (document.getElementById('multiplier') || document.getElementById('band3'))?.value
      );
      const tol =
        (document.getElementById('tolerance') || document.getElementById('band4'))?.value ||
        '± 5%';

      if (Number.isNaN(d1) || Number.isNaN(d2) || Number.isNaN(mult)) {
        bandResult.className = 'error-box show';
        bandResult.textContent = 'Vui lòng chọn đầy đủ cả 4 vạch màu hợp lệ.';
        return;
      }

      const totalOhms = (d1 * 10 + d2) * mult;
      const ratio = parseToleranceRatio(tol);
      const minOhms = totalOhms * (1 - ratio);
      const maxOhms = totalOhms * (1 + ratio);

      bandResult.className = 'result-box show';
      bandResult.innerHTML = `
        <div>Giá trị điện trở: <strong>${formatResistance(totalOhms)} (${tol})</strong></div>
        <div>Khoảng cho phép (${tol}): ${formatResistance(minOhms)} – ${formatResistance(maxOhms)}</div>
      `;
    });
  }
});
