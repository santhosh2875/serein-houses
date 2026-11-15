// The page for one house: house.html?id=<house id>
(() => {
  "use strict";

  const { data, $, make, picture, chrome, reveals } = window.SereinShared;
  const houses = data.houses;
  const id = new URLSearchParams(window.location.search).get("id");
  const index = houses.findIndex((h) => h.id === id);
  const bar = $("bar");

  if (index === -1) {
    chrome("House not found");
    $("house").hidden = true;
    $("missing").hidden = false;
    bar.classList.add("on-page");
    return;
  }

  const house = houses[index];
  const next = houses[(index + 1) % houses.length];
  chrome(house.name);

  picture($("heroPic"), `${house.id}-1`);
  picture($("roomPic"), `${house.id}-2`);
  picture($("detailPic"), `${house.id}-3`);

  $("housePlace").textContent = house.place;
  $("houseName").textContent = house.name;
  $("houseLine").textContent = house.line;
  $("houseText").textContent = house.text;
  $("askLink").href = `index.html?house=${house.id}#enquire`;
  $("navEnquire").href = `index.html?house=${house.id}#enquire`;
  $("nextLink").href = `house.html?id=${next.id}`;
  $("nextName").textContent = next.name;

  [["Size", house.area], ["Bedrooms", house.beds], ["Altitude", house.altitude], ["Price", house.price]].forEach(([label, value]) => {
    const cell = make("div");
    cell.append(make("dt", "", label), make("dd", "", String(value)));
    $("houseFacts").append(cell);
  });

  // The header is light over the picture at the top and dark over the page.
  const hero = document.querySelector(".house-hero");
  const setBar = () => bar.classList.toggle("on-page", hero.getBoundingClientRect().bottom < 70);
  window.addEventListener("scroll", setBar, { passive: true });
  setBar();

  reveals();
})();
