/** Сокращает subject до 15 символов + многоточие. */
export function truncateSubject(subject) {
  const text = String(subject || '');
  if (text.length <= 15) {
    return text;
  }
  return `${text.slice(0, 15)}…`;
}

/**
 * timestamp (секунды Unix) → ЧЧ:ММ ДД.ММ.ГГГГ
 */
export function formatReceived(timestamp) {
  const ms = Number(timestamp) < 1e12 ? Number(timestamp) * 1000 : Number(timestamp);
  const date = new Date(ms);
  if (Number.isNaN(date.getTime())) {
    return '';
  }

  const pad = (n) => String(n).padStart(2, '0');
  const hours = pad(date.getHours());
  const minutes = pad(date.getMinutes());
  const day = pad(date.getDate());
  const month = pad(date.getMonth() + 1);
  const year = date.getFullYear();

  return `${hours}:${minutes} ${day}.${month}.${year}`;
}
