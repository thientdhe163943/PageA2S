/** Đồng bộ đăng xuất giữa các tab. */
const CHANNEL = 'o2s-auth';

/** Hai BroadcastChannel trong cùng một tab vẫn nghe thấy nhau, nên cần nhận ra thông báo của chính mình. */
const TAB_ID = Math.random().toString(36).slice(2);

export function announceLogout(): void {
  const channel = new BroadcastChannel(CHANNEL);
  channel.postMessage(TAB_ID);
  channel.close();
}

export function onLogoutElsewhere(callback: () => void): () => void {
  const channel = new BroadcastChannel(CHANNEL);
  channel.onmessage = (event) => {
    if (event.data !== TAB_ID) callback();
  };
  return () => channel.close();
}
