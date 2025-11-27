## Video downloader extension ⬇️

Esta extensión se integra perfectamente en las páginas web para ofrecer dos funcionalidades clave de descarga de video:

1.  **Descarga Directa de Videos HTML5:** Añade un botón de descarga sobre cualquier elemento de video HTML5 (`<video>`) estándar.
2.  **Detección y Descarga de Streams HLS (M3U8):** Utiliza la API de `webRequest` para detectar los archivos **`.m3u8`** que se utilizan para la transmisión de streams adaptativos (como HLS) y presenta estos enlaces en un panel flotante.

---

## 🚀 Instalación y Uso

### Instalación (Modo Desarrollador)

Dado que se trata de una extensión local, debes cargarla en Chrome:

1.  Abre Google Chrome y ve a `chrome://extensions`.
2.  Activa el **Modo de desarrollador** (suele estar en la esquina superior derecha).
3.  Haz clic en **Cargar extensión sin empaquetar**.
4.  Selecciona la carpeta raíz de tu extensión (donde se encuentran `manifest.json`, `background.js`, `content.js`, etc.).
5.  La extensión se cargará y estará activa inmediatamente.

### Uso

#### 1. Descarga de Videos Estándar (`<video>`)

* Navega a cualquier página que contenga un video incrustado usando la etiqueta estándar de HTML5.
* Aparecerá un botón **"⬇ Descargar Video"** flotando sobre el reproductor de video. 
* Haz clic en el botón para iniciar la descarga del archivo de video (`.mp4`, `.webm`, etc.).

#### 2. Detección de Streams HLS (M3U8)

* Cuando reproduces un video que utiliza tecnología de streaming HLS (basada en el archivo `.m3u8`), la extensión lo detectará automáticamente.
* Un **panel flotante** aparecerá en la esquina superior derecha de la ventana del navegador.
* El panel mostrará el stream detectado como **"📹 HLS Stream (M3U8) detectado!"**.
* Haz clic en el botón **"Descargar / Copiar Link"**:
    * **Descarga:** Esto inicia la descarga del archivo `.m3u8`.
    * **Copiar Link:** Esto copia el URL del stream `.m3u8` al portapapeles, ideal para usar con reproductores externos como **VLC** o gestores de descarga como **JDownloader**.
* Puedes usar el ícono de **🗑** (papelera) para eliminar streams específicos del panel.

---

## 🛠️ Estructura del Código

La extensión se divide en tres archivos principales:

### 1. `manifest.json`

Define los permisos y la estructura.
* `"permissions"`: Requiere **`activeTab`** (para interactuar con la pestaña actual), **`downloads`** (para gestionar las descargas) y **`webRequest`** (para detectar peticiones de red).
* `"host_permissions"`: Requiere `<all_urls>` para monitorear peticiones en cualquier sitio web.

### 2. `background.js` (Service Worker)

Actúa como el cerebro de la extensión y gestiona la lógica de red y descargas:

* **Detección de Streams:** Escucha el evento `chrome.webRequest.onCompleted`. Si la URL de una petición contiene **`.m3u8`**, envía un mensaje (`streamDetectado`) al *content script* de la pestaña activa.
* **Gestión de Descargas:** Escucha el mensaje `descargarVideo` del *content script* e inicia la descarga del URL usando `chrome.downloads.download`.

### 3. `content.js`

Se inyecta en cada página para manipular el DOM y crear la interfaz de usuario:

* **`procesarVideo`:** Detecta los elementos `<video>` ya presentes o agregados dinámicamente (usando `MutationObserver`) y les añade el botón de descarga.
* **`mostrarBotonStream`:** Recibe el mensaje de detección (`streamDetectado`) desde `background.js`, crea el panel flotante (`panel-streamable`) y añade un botón para copiar/descargar el URL del stream HLS.
* **`MutationObserver`:** Monitorea el DOM de la página para detectar videos que se cargan después de la carga inicial (como en SPA o contenido dinámico).

---

## 🔗 Dependencias y Permisos

No se requieren librerías externas. La extensión utiliza puramente APIs nativas de Chrome y JavaScript/HTML/CSS estándar.

| Permiso | Propósito |
| :--- | :--- |
| `downloads` | Necesario para iniciar las descargas de archivos de video. |
| `webRequest` | Necesario para interceptar peticiones de red y detectar los archivos `.m3u8` de los streams. |
| `<all_urls>` | Necesario para monitorear peticiones en cualquier sitio web. |

---