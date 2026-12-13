export interface ContextMenuItem {
  click: () => void;
  label: string;
}

export interface ContextMenu {
  items: ContextMenuItem[];
  show: boolean;
}

const contextMenuState = () => useState<ContextMenu | null>(() => null);

export function useContextMenu() {
  const menu = contextMenuState();

  const open = (config: { items: ContextMenuItem[] }) => {
    menu.value = Object.assign(config, { show: true });
  };

  const close = () => {
    menu.value = null;
  };

  return {
    activeMenu: menu,
    close,
    open,
  };
}
