import { defineConfig, loadEnv } from "vite";
import QRCode from "qrcode";

export default defineConfig(({ mode }) => {
  const { VITE_URL } = loadEnv(mode, process.cwd());
  const qr = QRCode.toString(VITE_URL, {
    type: "svg",
    margin: 4,
    errorCorrectionLevel: "M",
    color: { dark: "#183e31" },
  });

  return {
    plugins: [
      {
        name: "download-qr",
        async transformIndexHtml(html) {
          return html.replace("<!-- download-qr -->", await qr);
        },
      },
    ],
  };
});
