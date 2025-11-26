// APİ Class

class API {
  constructor() {
    // baseurl i tanımla

    this.baseUrl = `https://shazam.p.rapidapi.com/v2`;

    //options tanımla
    this.options = {
      method: "GET",
      headers: {
        "x-rapidapi-key": "0e069bcf36msh15ed95f51bbcf34p17e5ccjsn978b3e112d04",
        "x-rapidapi-host": "shazam.p.rapidapi.com",
      },
    };

    //Müzik verilerini kaydetmek için boş bir dizi tanımla
    this.musics = [];
  }

  //!POPÜLER MÜZİKLERİ ALACAK FONKSİYON
  // apiden popüler müzikleri al ve return et
  async getPopularMusics() {
    try {
      const response = await fetch(
        `${this.baseUrl}/search?term=neffex`,
        this.options
      );

      // apiden gelenleri js e çevir

      const data = await response.json();

      //Herbir müzik verisini formatted diye bir değişkene aktar

      const formatted = data.results.songs.data.map((item) => item.attributes);

      // class ın içerisine müzik verilerini kaydet

      this.musics = formatted;

      return formatted;
    } catch (error) {
      alert(`Şarkılar alınırken bir hata oluştu.`);
      //hata durumunda boş dizi dönder

      return [];
    }
  }

  //! ARATILAN MÜZİKLERİ ALACAK FONKSİYON

  async getSearchMusic(query) {
    try {
      const response = await fetch(
        `${this.baseUrl}/search?term=${query}`,
        this.options
      );

      const data = await response.json();

      //Herbir müzik verisini formatted diye bir değişkene aktar

      const formatted = data.results.songs.data.map((item) => item.attributes);

      // class ın içerisine müzik verilerini kaydet

      this.musics = formatted;

      return formatted;
    } catch (error) {
      alert(
        "Arama işlemi sırasında bir hata oluştu.Lüften daha sonra tekrar deneyiniz."
      );

      //hata durumunda boş bir dizi return et

      return [];
    }
  }
}

export default API;
