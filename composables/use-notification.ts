interface Notification {
  title: string;
  text?: string;
  type: 'success' | 'error' | 'warning' | 'info';
  duration?: number;
}

const notificationState = () => useState<Array<Notification & { uuid: string }>>(() => []);

export function useNotification() {
  const notifications = notificationState();
  const notify = (message: Notification) => {
    // Web Crypto, in browsers and in Node >= 19 alike; `uncrypto` is not importable in a pnpm project.
    const data = Object.assign(message, { uuid: crypto.randomUUID() });
    data.duration ??= 5000;
    notifications.value.push(data);
  };

  const remove = (uuid: string) => {
    notifications.value = notifications.value.filter((n) => n.uuid !== uuid);
  };

  return {
    notify,
    remove,
    notifications,
  };
}
