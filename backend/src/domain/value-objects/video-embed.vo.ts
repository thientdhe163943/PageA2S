/**
 * Đổi link YouTube hoặc Vimeo sang địa chỉ nhúng. Trả null nếu không phải hai dịch vụ này,
 * nên địa chỉ đi vào iframe luôn do hệ thống tự ghép.
 */
export function toVideoEmbed(value: string): string | null {
  if (!URL.canParse(value)) return null;
  const url = new URL(value);
  if (url.protocol !== 'https:' && url.protocol !== 'http:') return null;
  const host = url.hostname.replace(/^(www|m)\./, '');
  const [first, second] = url.pathname.split('/').filter(Boolean);

  if (host === 'youtu.be') return youtube(first);
  if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
    return youtube(['embed', 'shorts', 'live'].includes(first) ? second : url.searchParams.get('v'));
  }
  if (host === 'vimeo.com') return vimeo(first, second);
  if (host === 'player.vimeo.com' && first === 'video') return vimeo(second, url.searchParams.get('h'));
  return null;
}

const youtube = (id: string | null | undefined) =>
  id && /^[\w-]{11}$/.test(id) ? `https://www.youtube-nocookie.com/embed/${id}` : null;

/** `hash` có ở video Vimeo không công khai. */
const vimeo = (id: string | undefined, hash: string | null | undefined) => {
  if (!id || !/^\d{1,12}$/.test(id)) return null;
  const suffix = hash && /^[0-9a-f]{6,20}$/.test(hash) ? `?h=${hash}` : '';
  return `https://player.vimeo.com/video/${id}${suffix}`;
};
