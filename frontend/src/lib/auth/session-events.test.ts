import { expect, it, vi } from 'vitest';
import { announceLogout, onLogoutElsewhere } from './session-events';

it('chỉ phản ứng với đăng xuất từ tab khác', async () => {
  const callback = vi.fn();
  const stop = onLogoutElsewhere(callback);
  announceLogout();
  const otherTab = new BroadcastChannel('o2s-auth');
  otherTab.postMessage('tab-khac');
  await vi.waitFor(() => expect(callback).toHaveBeenCalled());
  expect(callback).toHaveBeenCalledTimes(1);
  otherTab.close();
  stop();
});
