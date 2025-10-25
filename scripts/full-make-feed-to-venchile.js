import fs from "fs";

const feed = JSON.parse(fs.readFileSync("feed.json", "utf-8"));

const grouped = feed.reduce((acc, vehicle) => {
  const key = vehicle.manufacturer.title;
  if (!acc[key]) acc[key] = [];
  acc[key].push(vehicle);
  return acc;
}, {});

for (const [man, items] of Object.entries(grouped)) {
  const safeName = man.replace(/[\/\\?%*:|"<>]/g, "_");
  fs.writeFileSync(`./split/${safeName}.json`, JSON.stringify(items, null, 2));
}


const uniqueManufacturers = [...new Set(feed.map(v => v.manufacturer.title))];
fs.writeFileSync("brands.json", JSON.stringify(uniqueManufacturers, null, 2));
console.log("done");

