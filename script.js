const apiKey = "b9396680a1db44b4896a2acf3c380a20"; // ganti dengan API key kamu
const newsContainer = document.getElementById("newsContainer");

// Fungsi pencarian berita
$(document).ready(function () {
  $("#searchInput").on("keyup", function () {
    var value = $(this).val().toLowerCase();
    $("#newsContainer .card").filter(function () {
      $(this).toggle($(this).text().toLowerCase().indexOf(value) > -1);
    });
  });
});

// Ambil berita dari NewsAPI
fetch(`https://newsapi.org/v2/everything?q=sepak%20bola%20spanyol&language=id&apiKey=${apiKey}`)
  .then((response) => response.json())
  .then((data) => {
    data.articles.slice(0, 4).forEach((article) => {
      const card = document.createElement("div");
      card.classList.add("card");

      card.innerHTML = `
        <img src="${article.urlToImage || 'images/default.jpg'}" alt="Berita Sepak Bola">
        <div class="card-content">
          <h2>${article.title}</h2>
          <p>${article.description || "Tidak ada deskripsi."}</p>
          <a href="${article.url}" target="_blank">
            <button class="btn-read">Read More</button>
          </a>
        </div>
      `;
      newsContainer.appendChild(card);
    });
  })
  .catch((error) => console.error("Gagal memuat berita:", error));
