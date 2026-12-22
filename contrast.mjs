export function luminance(hex) {
  if (!/^#[\da-f]{6}$/i.test(hex)) throw new Error("Use six hex digits after #.");
  const [r, g, b] = hex.slice(1).match(/../g).map(pair => {
    const value = parseInt(pair, 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function assess(ink, paper, large = false) {
  const a = luminance(ink);
  const b = luminance(paper);
  const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
  const target = large ? 3 : 4.5;
  return { ratio, target, pass: ratio >= target };
}

export const samples = [
  { name: "Catalog body", ink: "#083d29", paper: "#f3f8f6" },
  { name: "Shelf list", ink: "#083d29", paper: "#cfe4dc" },
  { name: "Add button", ink: "#ffffff", paper: "#0b5c3e" },
  { name: "Faded caption (practice)", ink: "#929292", paper: "#ffffff" }
];
