/* DEVELOPER: Harshdeepsingh Majethiya, IS117-003, Fall 2026 */

// Every page on the site, with extra words people might search for
const sitePages = [
  { title: "Home", url: "index.html", words: "home tech buying guide computer" },
  { title: "Computer Specs", url: "specs.html", words: "cpu processor ram memory ssd storage gpu graphics display battery specs" },
  { title: "Device Recommendations", url: "recommendations.html", words: "recommendations overview devices laptop desktop" },
  { title: "School", url: "school.html", words: "school student college laptop chromebook battery weight classes homework" },
  { title: "Gaming", url: "gaming.html", words: "gaming games gpu nvidia rtx radeon cooling 120hz desktop" },
  { title: "Programming", url: "programming.html", words: "programming coding developer code docker linux windows macos keyboard" },
  { title: "Budget Guides", url: "budget.html", words: "budget price cheap cost money under 500 1000 deals" },
  { title: "Buying Tips", url: "tips.html", words: "tips buying return policy warranty reviews sales black friday video" },
  { title: "Contact", url: "contact.html", words: "contact help message email form question" },
  { title: "Terms of Use", url: "terms.html", words: "terms of use legal disclaimer" }
];

document.addEventListener("DOMContentLoaded", function () {
  const input = document.getElementById("searchInput");
  const box = document.getElementById("searchResults");
  if (!input || !box) { return; }
  const form = input.closest("form");

  function findMatches(query) {
    const q = query.trim().toLowerCase();
    if (q === "") { return []; }
    return sitePages.filter(function (p) {
      return (p.title + " " + p.words).toLowerCase().includes(q);
    });
  }

  function showResults() {
    const matches = findMatches(input.value);
    box.innerHTML = "";
    if (input.value.trim() === "") { return; }
    if (matches.length === 0) {
      const none = document.createElement("div");
      none.className = "list-group-item";
      none.textContent = "No pages found";
      box.appendChild(none);
      return;
    }
    matches.forEach(function (p) {
      const link = document.createElement("a");
      link.href = p.url;
      link.className = "list-group-item list-group-item-action";
      link.textContent = p.title;
      box.appendChild(link);
    });
  }

  input.addEventListener("input", showResults);

  // Pressing Enter goes to the first match
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const matches = findMatches(input.value);
    if (matches.length > 0) { window.location.href = matches[0].url; }
  });
});