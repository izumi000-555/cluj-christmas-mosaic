// =====================================================
// resize-photos.js
// Makes small copies of all the photos, so the project loads fast.
//
//   photos-original/red/red-01.jpg   (big, from the phone)
//   ->  photos/red/red-01.jpg        (small, max 800 px)
//
// How to run it (once):
//   1. npm install sharp
//   2. node resize-photos.js
// =====================================================

const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const INPUT_FOLDER = "photos-original";
const OUTPUT_FOLDER = "photos";
const MAX_SIZE = 800; // the longest side, in pixels
const SUBFOLDERS = ["red", "yellow", "green", "places"];
const IMAGE_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp"];

async function resizeOne(inputPath, outputPath) {
  await sharp(inputPath)
    .rotate() // turns the photo the right way up (phones save this as extra data)
    .resize(MAX_SIZE, MAX_SIZE, { fit: "inside", withoutEnlargement: true })
    .jpeg({ quality: 85 })
    .toFile(outputPath);
}

async function main() {
  if (!fs.existsSync(INPUT_FOLDER)) {
    console.log('Folder "' + INPUT_FOLDER + '" not found.');
    console.log("Put the photos from Google Drive in photos-original/red, photos-original/yellow ...");
    return;
  }

  let done = 0;
  let skipped = 0;

  for (const subfolder of SUBFOLDERS) {
    const inputDir = path.join(INPUT_FOLDER, subfolder);
    const outputDir = path.join(OUTPUT_FOLDER, subfolder);

    if (!fs.existsSync(inputDir)) {
      console.log("Missing folder: " + inputDir + " (skipped)");
      continue;
    }
    fs.mkdirSync(outputDir, { recursive: true });

    for (const fileName of fs.readdirSync(inputDir)) {
      const extension = path.extname(fileName).toLowerCase();

      if (!IMAGE_EXTENSIONS.includes(extension)) {
        if (!fileName.startsWith(".")) {
          console.log("Not a photo we can use: " + fileName + " (skipped)");
          skipped++;
        }
        continue;
      }

      // Always save as lowercase .jpg, so "Red-01.JPG" becomes "red-01.jpg"
      // and matches the names in script.js.
      const baseName = path.basename(fileName, path.extname(fileName)).toLowerCase();
      const outputPath = path.join(outputDir, baseName + ".jpg");

      try {
        await resizeOne(path.join(inputDir, fileName), outputPath);
        done++;
        console.log("OK  " + outputPath);
      } catch (error) {
        skipped++;
        console.log("ERROR  " + fileName + ": " + error.message);
      }
    }
  }

  console.log("");
  console.log("Done: " + done + " photos resized, " + skipped + " skipped.");
}

main();
