// Countries data
const countriesData = [
  { name: "Egypt", capital: "Cairo", region: "Africa" },
  { name: "Germany", capital: "Berlin", region: "Europe" },
  { name: "USA", capital: "Washington", region: "Americas" }
];

// Build the cards for any list of countries and show them on the page
function renderCountries(list) {
  let html = "";

  list.forEach((c) => {
    html += `
      <article class="country-card">
        <span class="badge">${c.region}</span>
        <h3>${c.name}</h3>
        <p>Capital: ${c.capital}</p>
      </article>
    `;
  });

  document.querySelector(".countries").innerHTML = html;
}

// Elements
const searchInput = document.querySelector("#search");
const regionSelect = document.querySelector("#Region");
const searchForm = document.querySelector("form");

// Filter by search text and region together
function applyFilters() {
  const text = searchInput.value.toLowerCase();
  const selected = regionSelect.value;
  localStorage.setItem("region", selected);

  const result = countriesData.filter((c) => {
    const matchesName = c.name.toLowerCase().includes(text);
    const matchesRegion = selected === "All" || c.region === selected;
    return matchesName && matchesRegion;
  });

  renderCountries(result);
}

// Events
searchInput.addEventListener("input", applyFilters);
regionSelect.addEventListener("change", applyFilters);

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
});

const savedRegion = localStorage.getItem("region");
if (savedRegion !== null) {
    regionSelect.value = savedRegion;
}

// First render
applyFilters();