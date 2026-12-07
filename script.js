// Track the existing Ads WhatsApp action without delaying or interrupting navigation.
document.addEventListener("click", (event) => {
  const link = event.target.closest?.("a[data-whatsapp]");
  if (!link || typeof window.gtag !== "function" || location.hostname !== "gokitejeri.com") return;
  window.gtag("event", "conversion", {
    send_to: "AW-958541049/_0oMCLGttMscEPnZiMkD",
    value: 1.0,
    currency: "EUR"
  });
});
