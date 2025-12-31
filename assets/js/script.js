// Ambil form
const form = document.querySelector(".contact-form");

form.addEventListener("submit", function (e) {
  e.preventDefault(); // stop submit default

  // Ambil data dari form
  const name = document.querySelector("#name").value.trim();
  const email = document.querySelector("#email").value.trim();
  const message = document.querySelector("#message").value.trim();

  // Validasi sederhana
  if (!name || !email || !message) {
    alert("Semua field harus diisi!");
    return;
  }

  // Format pesan untuk WhatsApp
  const whatsappMessage = `Halo, saya ${name} (${email}).\n\n${message}`;

  // Nomor WhatsApp tujuan (ganti dengan nomor kamu)
  const phoneNumber = "6285136130069"; // format internasional tanpa +

  // Buat link WhatsApp
  const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  // Redirect ke WhatsApp
  window.open(whatsappURL, "_blank");
});