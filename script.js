const url = "https://restcountries.com/v3.1/all?fields=name,flags,capital,currencies";

const container = document.getElementById("countries-container");
const paginationDiv = document.getElementById("pagination");
const pageInfo = document.getElementById("page-info");

let countries = [];
const itemsPerPage = 16;
let currentPage = 1;
const maxPageButtons = 10; 

fetch(url)
  .then(res => res.json())
  .then(data => {
      countries = data.sort((a, b) =>
          a.name.common.localeCompare(b.name.common)
      );
      displayCountries();
      setupPagination();
  });

function displayCountries() {
    container.innerHTML = "";

    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const pageItems = countries.slice(start, end);

    pageItems.forEach(country => {
        const card = document.createElement("div");
        card.className = "country-card";

        card.innerHTML = `
            <img src="${country.flags.png}" alt="Flag of ${country.name.common}">
            <div class="country-name">${country.name.common}</div>
            <div class="capital">${country.capital}</div>
            
        `;

        container.appendChild(card);
    });

    pageInfo.textContent = `Pages`;
}

function setupPagination() {
    paginationDiv.innerHTML = "";

    const totalPages = Math.ceil(countries.length / itemsPerPage);

    let startPage = Math.floor((currentPage - 1) / maxPageButtons) * maxPageButtons + 1;
    let endPage = Math.min(startPage + maxPageButtons - 1, totalPages);

    for (let i = startPage; i <= endPage; i++) {
        const btn = document.createElement("button");
        btn.textContent = i;

        if (i === currentPage) btn.classList.add("active");

        btn.addEventListener("click", () => {
            currentPage = i;
            displayCountries();
            setupPagination();
        });

        paginationDiv.appendChild(btn);
    }
}

