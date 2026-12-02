// veri.js: İlanları getirir, sayfayla ilgili hiçbir şey bilmez.
export async function ilanlariGetir(adres) {
  const yanit = await fetch(adres);
  
  // TAMAMLAYIN 1: Yanıt başarılı değilse (ör. 404) bir hata fırlatın
  if (!yanit.ok) {
    throw new Error(`HTTP hatası! Durum kodu: ${yanit.status}`);
  }
  
  // TAMAMLAYIN 2: Yanıtın gövdesini JSON olarak okuyun ve döndürün
  return await yanit.json();
}