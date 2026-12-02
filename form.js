document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("basvuru");
  const ileti = document.getElementById("basvuru-ileti");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault(); // Sayfanın yenilenmesini engeller

      // Form başarıyla doğrulandığında mesajı göster ve formu temizle
      ileti.textContent = "Başvurunuz alındı.";
      form.reset();
    });
  }
});