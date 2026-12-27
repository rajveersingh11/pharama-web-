import qrcode from "qrcode-generator";

export interface QrSvgOptions {
  size?: number;
  fgColor?: string;
  bgColor?: string;
}

export function generateQrSvg(url: string, options: QrSvgOptions = {}): string {
  const text = String(url || "").trim() || "https://example.com";
  const size = options.size ?? 240;
  const fgColor = options.fgColor ?? "#0f2942";
  const bgColor = options.bgColor ?? "#ffffff";

  const qr = qrcode(0, "M");
  qr.addData(text);
  qr.make();

  const moduleCount = qr.getModuleCount();
  const quietZone = 4;
  const totalModules = moduleCount + quietZone * 2;
  const cellSize = size / totalModules;

  let paths = "";
  for (let row = 0; row < moduleCount; row++) {
    for (let col = 0; col < moduleCount; col++) {
      if (qr.isDark(row, col)) {
        const x = ((col + quietZone) * cellSize).toFixed(2);
        const y = ((row + quietZone) * cellSize).toFixed(2);
        const w = (cellSize + 0.05).toFixed(2);
        paths += `<rect x="${x}" y="${y}" width="${w}" height="${w}" fill="${fgColor}"/>`;
      }
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="QR Code for ${text.replace(/"/g, "&quot;")}">
  <rect width="${size}" height="${size}" fill="${bgColor}"/>
  ${paths}
</svg>`;
}
