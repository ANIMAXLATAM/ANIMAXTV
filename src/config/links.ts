export interface PlatformDownload {
  id: 'pc' | 'android';
  title: string;
  subtitle: string;
  lastUpdated: string;
  buttonLabel: string;
  url: string;
}

export const SITE_LINKS = {
  pcDownloadUrl: 'https://mega.nz/file/sVF0HLRT#uw5oJ5uUVlLQdUG1oZ2y2ibMTyB4j5BqSHkGKC2JF-o',
  androidDownloadUrl: 'https://www.mediafire.com/file/h6m53w4v97dxf66/AnimaxLA+APP.apk/file',
  telegramGroupUrl: 'https://t.me/+Yl-DGNvCDCk4MGI5',
  paypalEmail: 'yonnielruiz@gmail.com',
  binanceEmail: 'yonnieljose123@gmail.com',
};

export const PLATFORM_DOWNLOADS: PlatformDownload[] = [
  {
    id: 'pc',
    title: 'Computadora (PC)',
    subtitle: 'Windows 10 o superior · Fase Beta',
    lastUpdated: '19/12/2026',
    buttonLabel: 'Descargar para PC',
    url: SITE_LINKS.pcDownloadUrl,
  },
  {
    id: 'android',
    title: 'Android Beta',
    subtitle: 'Android · Dispositivo móvil · Fase Beta',
    lastUpdated: '02/12/2026',
    buttonLabel: 'Descargar Android Beta',
    url: SITE_LINKS.androidDownloadUrl,
  },
];

export const OFFICIAL_ANNOUNCEMENT_TEXT = `¡Animax Latinoamérica ya está disponible para PC y Android en fase beta! 🎉💻📱

Queremos que toda la comunidad pruebe la aplicación desde ya, explore el proyecto y nos ayude a testear cada función para detectar errores, sugerir mejoras y pulir cada detalle.

⚠️ Importante: Al tratarse de una fase beta, pueden surgir fallos o cambios constantes. ¡Tu feedback es clave para mejorar!

🔗 Links de descarga:
💻 Computadora (PC - Windows 10 o superior): ${SITE_LINKS.pcDownloadUrl}
📱 Android Beta: ${SITE_LINKS.androidDownloadUrl}
💬 Reportar bugs y sugerencias (Telegram): ${SITE_LINKS.telegramGroupUrl}

💙 Apoya el proyecto:
Mantener y hacer crecer este proyecto requiere tiempo y recursos. Si te gusta lo que estamos construyendo y quieres darle un empujón, necesitamos donaciones. Cualquier aporte ayuda muchísimo a seguir adelante.

☕ Haz tu donación aquí:
PayPal: ${SITE_LINKS.paypalEmail}
Binance: ${SITE_LINKS.binanceEmail}

¡Gracias por ser parte desde el inicio! #AnimaxLatinoamérica #Animax #AndroidBeta #PC #Anime #Comunidad`;

const BASE = import.meta.env.BASE_URL;

export const ASSETS = {
  logo: `${BASE}assets/aistudio/Animax_logo.svg_e6b48e84.png`,
  collageBackground: `${BASE}assets/aistudio/FB_IMG_1796081854263_e27af9d1.jpg`,
  promoBanner: `${BASE}assets/aistudio/anchoo_db4e12ea.jpeg`,
};
