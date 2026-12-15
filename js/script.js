const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.style.background = window.scrollY > 40 ? 'rgba(15,23,42,0.98)' : 'rgba(15,23,42,0.95)';
});

const area = document.getElementById('area');
const type = document.getElementById('type');
const calcPrice = document.getElementById('calcPrice');

function calc() {
  if (!area || !type || !calcPrice) return;
  const a = parseFloat(area.value) || 0;
  const t = parseFloat(type.value) || 0;
  const min = Math.round(a * t);
  const max = Math.round(min * 1.2);
  calcPrice.textContent = `${min.toLocaleString('ru-RU')} – ${max.toLocaleString('ru-RU')} ₽`;
}
if (area && type) {
  area.addEventListener('input', calc);
  type.addEventListener('change', calc);
  calc();
}

const form = document.getElementById('leadForm');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const success = document.getElementById('success');

    if (!name || !phone) {
      success.textContent = 'Введите имя и телефон';
      success.style.color = '#dc2626';
      return;
    }
    success.textContent = 'Заявка принята! Перезвоним в течение 15 минут.';
    success.style.color = '#16a34a';
    form.reset();
    calc();
  });
}
