//!İMPORTS

import API from "./api.js";
import UI from "./ui.js";

//! ÖRNEK AL
const api = new API();
const ui = new UI();

//! SAYFA YÜKLENDİĞİNDE

document.addEventListener("DOMContentLoaded", async () => {
  // Loader render et

  ui.renderLoader();

  // Apiden Verileri al

  const songs = await api.getPopularMusics();

  // alınan veriler için birer card oluştur

  ui.renderCart(songs);
});

//!FORM GÖNDERİLDİĞİNDE

//Forma bir olay izleyicisi ekle

ui.form.addEventListener("submit", async (e) => {
  // submit oldugunda sayfa yenilenmesini durdur.

  e.preventDefault();

  // forma yazılan metini bul

  const query = e.target[0].value.trim();

  // eğer kullanıcı değer girmeden submit ederse uyarı ver

  if (!query) {
    alert("Lütfen geçerli bir arama işlemi gerçekleştiriniz!!");
    // fonksiyonu durdur
    return;
  }

  // loader ekle
  ui.renderLoader();

  // musicTitle yi dinamikleştir

  ui.musicTitle.textContent = `${query} için sonuçlar`;

  // formun gönderilmesi sonucunda aranan kelimeyi api ye istek at
  const songs = await api.getSearchMusic(query);

  // apiden gelen verileri renderla

  ui.renderCart(songs);
});

//! OYNAT BUTONUNA TIKLANINCA

ui.musicList.addEventListener("click", (e) => {
  if (e.target.className === "play") {
    // oynatılacak müziğin id sine eriş
    const id = e.target.dataset.id;

    const music = api.musics.find((music) => music.playParams.id == id);

    ui.renderPlayer(music);
  }
});
