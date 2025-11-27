const procesarVideo = video => {
    if (video.hasAttribute("data-extension-procesado")) return;

    const src = video.currentSrc || video.src;

    video.dataset.extensionProcesado = "true";

    if (!src || src.startsWith("blob:")) {
        video.style.border = "2px solid orange";
        return;
    }

    const btn = document.createElement("button");
    btn.textContent = "⬇ Descargar Video";
    btn.className = "btn-download";

    btn.addEventListener("click", e => {
        e.preventDefault();
        e.stopPropagation();

        chrome.runtime.sendMessage({ action: "descargarVideo", url: src });

        btn.textContent = "⬇ Iniciando...";
        setTimeout(() => (btn.textContent = "⬇ Descargar Video"), 2000);
    });

    video.parentElement?.insertBefore(btn, video);
};

document.querySelectorAll("video").forEach(procesarVideo);

const observer = new MutationObserver(mutations => {
    for (const { addedNodes } of mutations) {
        addedNodes.forEach(node => {
            if (node.tagName === "VIDEO") procesarVideo(node);

            if (node.nodeType === 1)
                node.querySelectorAll?.("video").forEach(procesarVideo);
        });
    }
});

observer.observe(document.body, { childList: true, subtree: true });

const panel = document.createElement("div");
panel.className = "panel-streamable";
document.body.appendChild(panel);

chrome.runtime.onMessage.addListener(({ action, url, tipo }) => {
    if (action === "streamDetectado") mostrarBotonStream(url, tipo);
});

const mostrarBotonStream = (url, tipo) => {
    if (tipo === "Video MP4") return;

    panel.style.display = "block";
    const id = btoa(url);

    if (document.getElementById(id)) return;

    const cont = document.createElement("div");
    cont.style.cssText = `
        margin-bottom: 10px; 
        border-bottom: 1px solid #555; 
        padding-bottom: 5px;
        position: relative;
    `;
    const trash = document.createElement("button");
    trash.innerHTML = "🗑";
    trash.title = "Eliminar este stream";
    trash.className = "btn-trash";

    trash.onclick = () => {
        cont.remove();
        if (!panel.hasChildNodes()) {
            panel.style.display = "none";
        }
    };

    const label = document.createElement("div");
    label.textContent = `📹 ${tipo} detectado!`;
    Object.assign(label.style, {
        fontWeight: "bold",
        fontSize: "12px",
        color: "#4caf50",
        paddingRight: "20px"
    });

    const btn = document.createElement("button");
    btn.id = id;
    btn.textContent = "Descargar / Copiar Link";
    btn.className = "btn-download-copy";

    btn.onclick = async () => {
        await navigator.clipboard.writeText(url);
        btn.textContent = "URL Copiada (Usar en VLC/JDownloader)";

        chrome.runtime.sendMessage({ action: "descargarVideo", url });

        setTimeout(() => (btn.textContent = "Descargar / Copiar Link"), 3000);
    };

    cont.append(trash, label, btn);
    panel.appendChild(cont);
};