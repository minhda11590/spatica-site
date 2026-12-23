// Cubie on the edge of the card moves on its own, and is glad when tapped. Drawn by test/site_cubie.dart and
// tools/site_cubie.py. People who ask their device for less motion get a still picture and no reaction.
const seat = document.querySelector(".cubie"), picture = seat.querySelector("img");
const less = matchMedia("(prefers-reduced-motion: reduce)");
let film, address, back;
seat.addEventListener("click", async () => {
  if (less.matches) return;
  film ??= await (await fetch("img/cubie-glad.webp")).blob();
  clearTimeout(back);
  if (address) URL.revokeObjectURL(address);
  // A new address each time, or the film would not start again.
  picture.src = address = URL.createObjectURL(film);
  back = setTimeout(() => (picture.src = "img/cubie.webp"), 3400);
});
