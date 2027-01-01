export interface PlatformDownload {
  id: 'pc' | 'android' | 'android-tv';
  title: string;
  subtitle: string;
  buttonLabel: string;
  url?: string;
  updatedAt?: string;
  downloaderCode?: string;
}

export const SITE_LINKS = {
  pcDownloadUrl: 'https://mega.nz/file/sVF0HLRT#uw5oJ5uUVlLQdUG1oZ2y2ibMTyB4j5BqSHkGKC2JF-o',
  pcUpdatedAt: '31/12/2026',
  androidDownloadUrl: 'https://www.mediafire.com/file/k3v5gd960za8vf6/Animax_APP.apk/file',
  androidUpdatedAt: '29/12/2026',
  androidTvUpdatedAt: '29/12/2026',
  androidTvDownloaderCode: '5465950',
  telegramGroupUrl: 'https://t.me/+Yl-DGNvCDCk4MGI5',
  paypalEmail: 'yonnielruiz@gmail.com',
  binanceEmail: 'yonnieljose123@gmail.com',
};

export const PLATFORM_DOWNLOADS: PlatformDownload[] = [
  {
    id: 'pc',
    title: 'Computadora (PC)',
    subtitle: 'Windows 10 o superior · Fase Beta',
    updatedAt: SITE_LINKS.pcUpdatedAt,
    buttonLabel: 'Descargar para PC',
    url: SITE_LINKS.pcDownloadUrl,
  },
  {
    id: 'android',
    title: 'Android Beta',
    subtitle: 'Android · Dispositivo móvil · Fase Beta',
    updatedAt: SITE_LINKS.androidUpdatedAt,
    buttonLabel: 'Descargar Android Beta',
    url: SITE_LINKS.androidDownloadUrl,
  },
  {
    id: 'android-tv',
    title: 'Android TV / TV Box',
    subtitle: 'Smart TV y TV Box · Vía Downloader',
    updatedAt: SITE_LINKS.androidTvUpdatedAt,
    downloaderCode: SITE_LINKS.androidTvDownloaderCode,
    buttonLabel: 'Copiar código Downloader',
  },
];

export const OFFICIAL_ANNOUNCEMENT_TEXT = `¡Animax Latinoamérica ya está disponible para PC, Android y Android TV / TV Box en fase beta! 🎉💻📱📺

Queremos que toda la comunidad pruebe la aplicación desde ya, explore el proyecto y nos ayude a testear cada función para detectar errores, sugerir mejoras y pulir cada detalle.

⚠️ Importante: Al tratarse de una fase beta, pueden surgir fallos o cambios constantes. ¡Tu feedback es clave para mejorar!

🔗 Links de descarga:
💻 Computadora (PC - Windows 10 o superior, actualizado ${SITE_LINKS.pcUpdatedAt}): ${SITE_LINKS.pcDownloadUrl}
📱 Android Beta (actualizado ${SITE_LINKS.androidUpdatedAt}): ${SITE_LINKS.androidDownloadUrl}
📺 Android TV / TV Box (actualizado ${SITE_LINKS.androidTvUpdatedAt}) — Código Downloader: ${SITE_LINKS.androidTvDownloaderCode}
💬 Reportar bugs y sugerencias (Telegram): ${SITE_LINKS.telegramGroupUrl}

💙 Apoya el proyecto:
Mantener y hacer crecer este proyecto requiere tiempo y recursos. Si te gusta lo que estamos construyendo y quieres darle un empujón, necesitamos donaciones. Cualquier aporte ayuda muchísimo a seguir adelante.

☕ Haz tu donación aquí:
PayPal: ${SITE_LINKS.paypalEmail}
Binance: ${SITE_LINKS.binanceEmail}

¡Gracias por ser parte desde el inicio! #AnimaxLatinoamérica #Animax #AndroidBeta #AndroidTV #PC #Anime #Comunidad`;

const BASE = import.meta.env.BASE_URL;

export const ASSETS = {
  logo: `${BASE}assets/aistudio/Animax_logo.svg_e6b48e84.png`,
  collageBackground: `${BASE}assets/aistudio/FB_IMG_1796081854263_e27af9d1.jpg`,
};
