import sharp from "sharp";
const { sin, cos, PI } = Math;
let seed = 42;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
let s =
  '<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="1120" viewBox="-360 -280 720 560">';
function dot(x, y, r, c, a) {
  s +=
    '<circle cx="' +
    x.toFixed(2) +
    '" cy="' +
    y.toFixed(2) +
    '" r="' +
    r.toFixed(2) +
    '" fill="' +
    c +
    '" opacity="' +
    a.toFixed(2) +
    '"/>';
}
for (let i = 0; i < 1900; i++)
  dot(
    rand() * 680 - 340,
    rand() * 500 - 250,
    rand() ** 4 * 1.25 + 0.2,
    "#75dce9",
    rand() * 0.55,
  );
for (let j = 0; j < 112; j++) {
  const v = (j * PI) / 56;
  for (let i = 0; i < 360; i++) {
    const t = (i * PI) / 180,
      b = v + 2 * t;
    const r = 158 + 28 * cos(3 * t + 0.4) + (69 + 23 * sin(3 * t)) * cos(b);
    const x = r * cos(t),
      y =
        r * sin(t) * 0.73 +
        (88 + 18 * cos(t * 3)) * sin(b) * 0.67 +
        48 * sin(2 * t);
    const h = (1 + sin(t + 1.2) * 0.6 + cos(b) * 0.4) / 2;
    const col =
      "rgb(" +
      Math.round(67 + 65 * h) +
      "," +
      Math.round(140 + 115 * h) +
      "," +
      Math.round(255 - 36 * h) +
      ")";
    const a = (0.27 + (0.7 * (1 + sin(b + 0.5))) / 2) * (0.6 + 0.4 * rand());
    dot(x * 1.07 + y * 0.32, y * 0.96 - x * 0.22, 0.55 + 0.68 * a, col, a);
    if (rand() < 0.065)
      dot(
        x * 1.07 + y * 0.32 + (rand() - 0.5) * 78,
        y * 0.96 - x * 0.22 + (rand() - 0.5) * 78,
        rand() * 1.3,
        col,
        rand() * 0.6,
      );
  }
}
const img = await sharp(Buffer.from(s + "</svg>"))
  .png()
  .toBuffer();
await sharp(img)
  .webp({ quality: 93, alphaQuality: 95 })
  .toFile("public/field.webp");
