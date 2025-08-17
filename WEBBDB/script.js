// ฟังก์ชันคำนวณภาษี
document.getElementById('calculate-btn').addEventListener('click', function () {
  const income = parseFloat(document.getElementById('income').value) || 0;
  const expenses = parseFloat(document.getElementById('expenses').value) || 0;
  const deductions = parseFloat(document.getElementById('deductions').value) || 0;

  const netIncome = income - expenses - deductions;
  let tax = 0;

  if (netIncome > 5000000) {
    tax = (netIncome - 5000000) * 0.35 + 1260000;
  } else if (netIncome > 2000000) {
    tax = (netIncome - 2000000) * 0.30 + 365000;
  } else if (netIncome > 1000000) {
    tax = (netIncome - 1000000) * 0.25 + 115000;
  } else if (netIncome > 750000) {
    tax = (netIncome - 750000) * 0.20 + 65000;
  } else if (netIncome > 500000) {
    tax = (netIncome - 500000) * 0.15 + 27500;
  } else if (netIncome > 300000) {
    tax = (netIncome - 300000) * 0.10 + 7500;
  } else if (netIncome > 150000) {
    tax = (netIncome - 150000) * 0.05;
  } else {
    tax = 0;
  }

  const resultBox = document.getElementById('result-box');
  const taxResult = document.getElementById('tax-result');

  taxResult.innerHTML = `
    <p>รายได้สุทธิ: <strong>${netIncome.toLocaleString()} บาท</strong></p>
    <p class="fs-5">ภาษีที่ต้องจ่าย: <strong class="text-success">${tax.toLocaleString()} บาท</strong></p>
  `;
  resultBox.classList.remove('d-none');
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});
