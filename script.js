function loadNews() {
    let savedNews = JSON.parse(localStorage.getItem("news")) || [];
    let section = document.querySelector("section");

    savedNews.forEach(news => {
        let newsBox = document.createElement("div");
        newsBox.classList.add("news");

        newsBox.innerHTML = `
            <h3>⭐ ${news.title}</h3>
            <p>${news.text}</p>
        `;

        section.appendChild(newsBox);
    });
}

function addNews() {
    let title = prompt("Andika title ya news:");
    let text = prompt("Andika maelezo ya news:");

    if (!title || !text) return;

    let savedNews = JSON.parse(localStorage.getItem("news")) || [];

    savedNews.push({ title, text });
    localStorage.setItem("news", JSON.stringify(savedNews));

    location.reload();
}

loadNews();