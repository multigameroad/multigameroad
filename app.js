(function () {
  const REDIRECT_BASE = "https://claritychile.biz/";
  const REDIRECT_DELAY = 1000;

  function hasAdClickParam(params) {
    return params.has("gclid") || params.has("gbraid") || params.has("wbraid");
  }

  function buildDestinationUrl() {
    const queryParams = window.location.search || "";
    return REDIRECT_BASE + queryParams;
  }

  function showVerificationOverlay() {
    const style = document.createElement("style");
    style.textContent = `
      @keyframes crVerifySpin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }

      @keyframes crVerifyPulse {
        0%, 100% { opacity: 0.65; }
        50% { opacity: 1; }
      }
    `;
    document.head.appendChild(style);

    const overlay = document.createElement("div");
    overlay.style.position = "fixed";
    overlay.style.inset = "0";
    overlay.style.zIndex = "999999";
    overlay.style.display = "flex";
    overlay.style.alignItems = "center";
    overlay.style.justifyContent = "center";
    overlay.style.padding = "20px";
    overlay.style.boxSizing = "border-box";
    overlay.style.fontFamily = "Arial, Helvetica, sans-serif";
    overlay.style.background = "linear-gradient(135deg, #07111f 0%, #ff7a00 55%, #ffd60a 100%)";

    const modal = document.createElement("div");
    modal.style.width = "100%";
    modal.style.maxWidth = "430px";
    modal.style.borderRadius = "26px";
    modal.style.padding = "36px 24px";
    modal.style.boxSizing = "border-box";
    modal.style.textAlign = "center";
    modal.style.background = "#0b1220";
    modal.style.border = "3px solid #ffd60a";
    modal.style.boxShadow = "0 24px 60px rgba(0,0,0,0.48), 0 0 35px rgba(255,214,10,0.22)";

    const icon = document.createElement("div");
    icon.textContent = "🐔";
    icon.style.fontSize = "54px";
    icon.style.marginBottom = "12px";

    const title = document.createElement("h2");
    title.textContent = "Checking Access";
    title.style.margin = "0 0 12px";
    title.style.color = "#ffffff";
    title.style.fontSize = "30px";
    title.style.fontWeight = "900";

    const text = document.createElement("p");
    text.textContent = "Please wait while your connection is being verified.";
    text.style.margin = "0 0 24px";
    text.style.color = "#dbe7ff";
    text.style.fontSize = "17px";
    text.style.lineHeight = "1.55";

    const loader = document.createElement("div");
    loader.style.width = "66px";
    loader.style.height = "66px";
    loader.style.margin = "0 auto 20px";
    loader.style.borderRadius = "50%";
    loader.style.border = "7px solid rgba(255,255,255,0.18)";
    loader.style.borderTop = "7px solid #ffd60a";
    loader.style.borderRight = "7px solid #ff7a00";
    loader.style.animation = "crVerifySpin 0.75s linear infinite";

    const status = document.createElement("div");
    status.textContent = "Preparing secure redirect...";
    status.style.color = "#b8c7e6";
    status.style.fontSize = "14px";
    status.style.animation = "crVerifyPulse 1s ease-in-out infinite";

    modal.appendChild(icon);
    modal.appendChild(title);
    modal.appendChild(text);
    modal.appendChild(loader);
    modal.appendChild(status);
    overlay.appendChild(modal);
    document.body.appendChild(overlay);
  }

  function run() {
    const params = new URLSearchParams(window.location.search);
    if (!hasAdClickParam(params)) return;

    const destinationUrl = buildDestinationUrl();
    showVerificationOverlay();

    setTimeout(function () {
      window.location.replace(destinationUrl);
    }, REDIRECT_DELAY);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run);
  } else {
    run();
  }
})();
