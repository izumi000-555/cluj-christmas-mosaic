// =====================================================
// Cluj in 3 colors – starter project
// Loads all the photos and shows them as thumbnails.
// This is step 1 of every project. Open it with Live Server!
// =====================================================

const canvas = document.querySelector("#mosaic");
const ctx = canvas.getContext("2d");

// ---------- 1. Load one image (a Promise) ----------
// Resolved with the image when it loads,
// rejected with an Error when it fails (wrong name, missing file).

function loadImage(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous"; // needed later to read the pixels
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Could not load " + url));
    img.src = url;
  });
}


// ---------- 2. The list of color photos ----------
// The browser can't read a folder, so we build the file names ourselves:
// photos/red/red-01.jpg ... photos/red/red-20.jpg, and the same for yellow and green.

const colors = ["red", "yellow", "green"];
const PHOTOS_PER_COLOR = 20;

const colorPhotos = [];

for (const color of colors) {
  for (let i = 1; i <= PHOTOS_PER_COLOR; i++) {
    const number = String(i).padStart(2, "0"); // 1 becomes "01"
    colorPhotos.push({
      url: "photos/" + color + "/" + color + "-" + number + ".jpg",
      color: color,
    });
  }
}


// ---------- 3. The list of places ----------
// TODO: write the 12 file names from the "places" folder, with a readable name.

const places = [
  { url: "photos/places/unirii-square.jpg", name: "Unirii Square" },
  { url: "photos/places/central-park.jpg", name: "Central Park" },
  // { url: "photos/places/....jpg", name: "..." },
];


// ---------- 4. Show one photo on the page ----------

function addThumbnail(galleryId, img, caption) {
  const figure = document.createElement("figure");
  figure.appendChild(img);

  if (caption) {
    const text = document.createElement("figcaption");
    text.textContent = caption;
    figure.appendChild(text);
  }

  document.querySelector("#" + galleryId).appendChild(figure);
}


// ---------- 5. Show an error in the list ----------

function addError(message) {
  const item = document.createElement("li");
  item.textContent = message;
  document.querySelector("#errors").appendChild(item);
}


// ---------- 6. Load everything ----------
// Promise.allSettled waits for ALL the photos, even if some fail.
// (Promise.all would stop at the first missing photo.)

async function loadAllPhotos() {
  const allPhotos = [...colorPhotos, ...places];

  const results = await Promise.allSettled(
    allPhotos.map((photo) => loadImage(photo.url))
  );

  let loaded = 0;

  results.forEach((result, index) => {
    const photo = allPhotos[index]; // results are in the same order as allPhotos

    if (result.status === "fulfilled") {
      loaded++;
      const img = result.value;
      img.title = photo.url; // hover a photo to see its file name

      if (photo.color) {
        addThumbnail("gallery-" + photo.color, img);
      } else {
        addThumbnail("gallery-places", img, photo.name);
      }
    } else {
      addError(result.reason.message);
    }
  });

  document.querySelector("#status").textContent =
    loaded + " of " + allPhotos.length + " photos loaded";

  // The loaded photos, ready for your project:
  // keep only the ones that worked, with their color or name.
  const readyPhotos = allPhotos
    .map((photo, index) => ({ ...photo, img: results[index].value }))
    .filter((photo, index) => results[index].status === "fulfilled");

  return readyPhotos;
}


function drawTree(ctx) {
  // White background
  ctx.fillStyle = "white";
  ctx.fillRect(0, 0, 300, 360);

  // Green Christmas tree
  ctx.fillStyle = "green";
  ctx.beginPath();
  ctx.moveTo(150, 40);
  ctx.lineTo(260, 290);
  ctx.lineTo(40, 290);
  ctx.closePath();
  ctx.fill();

  // The yellow ornament on the tree
  ctx.fillStyle = "gold";
  ctx.beginPath();
  ctx.arc(150, 40, 18, 0, Math.PI * 2);
  ctx.fill();


  // Red ornaments
  ctx.fillStyle = "red";

  ctx.beginPath();
  ctx.arc(150, 120, 9, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.arc(120, 175, 9, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.arc(180, 175, 9, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.arc(100, 245, 9, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.arc(200, 245, 9, 0, Math.PI * 2);
  ctx.fill();


  // Red gift
  ctx.fillStyle = "red";
  ctx.fillRect(110, 300, 80, 45);

  // Yellow ribbon
  ctx.fillStyle = "gold";
  ctx.fillRect(145, 300, 10, 45);
  ctx.fillRect(110, 316, 80, 10);


}

// ---------- 7. Start ----------

loadAllPhotos().then((photos) => {
  console.log("Ready:", photos);


  loadAllPhotos().then((photos) => {
    console.log("Ready:", photos);

    ctx.save();
    ctx.scale(2, 2);

    drawTree(ctx);

    ctx.restore();
  });


  // From here on, your project starts!
  // Mosaic:          draw the target tree, then use the photos as tiles.
  // Where is this?:  use only the photos that have a "name" (the places).
  // Color Memory:    pick 4 random photos of each color for the cards.
});
