//! Ui İşlemleri için oluşturulan Uı clası

class UI {
  constructor() {
    //!HTML DEN JS E ELEMAN ÇEKME

    this.musicList = document.querySelector(".music-list");
    this.form = document.querySelector("form");
    this.musicTitle = document.querySelector("#music-title");
    this.player = document.querySelector(".player");
  }

  // ! ŞARKI KARTLARINI RENDERLAYACAK FONKSİYON

  renderCart(songs) {
    //musicList in içeriğini sıfırla(Loader ı kaldırmak için)

    this.musicList.innerHTML = "";
    songs.forEach((song) => {
      // yeni bir div oluştur
      const card = document.createElement("div");

      // oluşturulan dive card clası ekle
      card.classList.add("card");

      const imageUrl = song.artwork.url
        .replace("{w}", "300")
        .replace("{h}", "300");

      // cart claslı divin içeriğini belirle ve dinamik yap
      card.innerHTML = `     
              <figure>
                <img
                  src="${imageUrl}"
                  alt="music-image"
                />

                <div class="play" data-id="${song.playParams.id}">
                  <i class="bi bi-play-fill"></i>
                </div>
              </figure>

              <div class="music-info">
                <h4>${song.name}</h4>
                <h4>${song.artistName}</h4>
              </div>
            `;

      this.musicList.appendChild(card);
    });
  }

  //! LOADER RENDER EDECEK FONKSİYON

  renderLoader() {
    this.musicList.innerHTML = `<div class="loader-wrapper">

<div class="loader">
  <div class="cell d-0"></div>
  <div class="cell d-1"></div>
  <div class="cell d-2"></div>

  <div class="cell d-1"></div>
  <div class="cell d-2"></div>
  
  
  <div class="cell d-2"></div>
  <div class="cell d-3"></div>
  
  
  <div class="cell d-3"></div>
  <div class="cell d-4"></div>
  
  
</div>




</div>`;
  }

  //!PLAYER ALANINI RENDER EDECEK FONKSİYON

  renderPlayer(music) {
    const imageUrl = music.artwork.url
      .replace("{w}", "300")
      .replace("{h}", "300");
    this.player.innerHTML = `  
      <div class="info">
        <img id="music-image" src="${imageUrl}" alt="music-image"  />

        <div>
         <h5>${music.name}</h5>
        <h5>${music.artistName}</h5>
    
        
        </div>
      </div>

  
      <div class="audio-wrapper">
        <audio src="${music.previews[0].url}" controls autoplay ></audio>
      </div>

      <div class="icons">
        <i class="bi bi-apple-music"></i>
        <i class="bi bi-music-note-list"></i>
        <i class="bi bi-pc-display"></i>
      </div>`;

    // audio elemanına eriş
    const audioElement = document.querySelector("audio");

    // müzik başladığında sesi kısık olsun

    audioElement.volume = 0.3;

    // play butonuna basıldığında resim dönsün

    audioElement.addEventListener("play", () => {
      // resime eriş

      const image = document.querySelector("#music-image");

      // animate class ı ekle
      image.classList.add("animate");
    });

    // müzik durdurulduğunda resimin dönmesi dursun

    audioElement.addEventListener("pause", () => {
      //resime eriş
      const image = document.querySelector("#music-image");

      // durdurunca animasyon da dursun
      image.classList.remove("animate");
    });
  }
}

export default UI;
