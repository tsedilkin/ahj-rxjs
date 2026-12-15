const DEFAULT_HTTP = 'http://localhost:3000';
const STORAGE_HTTP = 'rxjsHttpHost';

function fromQuery(key) {
  try {
    return new URLSearchParams(window.location.search).get(key);
  } catch (e) {
    return null;
  }
}

export function getHttpHost() {
  return (
    fromQuery('host') ||
    window.localStorage.getItem(STORAGE_HTTP) ||
    process.env.API_HTTP_HOST ||
    DEFAULT_HTTP
  );
}

export function setHttpHost(httpHost) {
  const http = String(httpHost || '')
    .trim()
    .replace(/\/$/, '');
  if (!http) {
    return;
  }
  window.localStorage.setItem(STORAGE_HTTP, http);
}

/**
 * Страница не на localhost, а API всё ещё указывает на localhost —
 * типичный случай GitHub Pages без задеплоенного backend.
 */
export function isLikelyUnreachableLocalBackend() {
  const pageHost = window.location.hostname;
  const isLocalPage =
    pageHost === 'localhost' ||
    pageHost === '127.0.0.1' ||
    pageHost === '[::1]';
  if (isLocalPage) {
    return false;
  }

  try {
    const apiHost = new URL(getHttpHost()).hostname;
    return apiHost === 'localhost' || apiHost === '127.0.0.1';
  } catch (e) {
    return false;
  }
}

export function backendHelpMessage(httpHost) {
  const host = httpHost || getHttpHost();
  return [
    `Не удалось связаться с сервером (${host}).`,
    'Нужен запущенный backend (локально или на Render/Vercel).',
    'Укажите адрес в поле ниже или откройте страницу с параметром:',
    '?host=https://YOUR_HOST',
  ].join(' ');
}
