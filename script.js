const form = document.getElementById('order-form');
const status = document.getElementById('form-status');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const nama = form.elements.nama.value.trim();
  const buku = form.elements.buku.options[form.elements.buku.selectedIndex].text;

  status.textContent = `Terima kasih, ${nama}. Pesanan "${buku}" berhasil dicatat (demo).`;
  status.classList.add('is-visible');

  form.reset();

  window.setTimeout(() => {
    status.classList.remove('is-visible');
  }, 6000);
});
