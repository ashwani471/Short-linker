const mapper = {
  Ashwani: "https://github.com/ashwani471",
};

const urlParams = new URLSearchParams(window.location.search);
const query = urlParams.get("q");

if (mapper[query]) {
  window.location.href = mapper[query];
}
