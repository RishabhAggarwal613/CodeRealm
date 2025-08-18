export default function manifest() {
  return {
    name: "CodeRealm",
    short_name: "CodeRealm",
    description: "Real-time collaborative coding platform.",
    start_url: "/",
    display: "standalone",
    background_color: "#0b1020",
    theme_color: "#6366f1",
    icons: [
      { src: "/icons/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/android-chrome-512x512.png", sizes: "512x512", type: "image/png" }
    ]
  };
}
