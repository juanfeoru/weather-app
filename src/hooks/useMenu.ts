import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react';

type MenuFocusTarget = 'first' | 'last' | 'selected';

function getMenuItems(menu: HTMLElement | null): HTMLElement[] {
  if (!menu) return [];

  return Array.from(menu.querySelectorAll<HTMLElement>('[role^="menuitem"]'));
}

function focusMenuItem(menu: HTMLElement | null, target: MenuFocusTarget) {
  const items = getMenuItems(menu);
  const selected = menu?.querySelector<HTMLElement>('[aria-checked="true"]');

  const item =
    target === 'last'
      ? items[items.length - 1]
      : target === 'selected'
        ? (selected ?? items[0])
        : items[0];

  item?.focus();
}

export function useMenu(initialFocus: MenuFocusTarget = 'first') {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const focusTargetRef = useRef<MenuFocusTarget>(initialFocus);

  function openMenu(target: MenuFocusTarget = initialFocus) {
    focusTargetRef.current = target;
    setOpen(true);
  }

  function closeMenu(restoreFocus = false) {
    setOpen(false);

    if (restoreFocus) {
      triggerRef.current?.focus();
    }
  }

  useEffect(() => {
    if (!open) return;

    focusMenuItem(menuRef.current, focusTargetRef.current);

    function handlePointerDown(event: PointerEvent) {
      if (!(event.target instanceof Node) || !containerRef.current?.contains(event.target)) {
        setOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key !== 'Escape') return;

      event.preventDefault();
      setOpen(false);
      triggerRef.current?.focus();
    }

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  function handleTriggerClick() {
    if (open) {
      closeMenu();
    } else {
      openMenu();
    }
  }

  function handleTriggerKeyDown(event: ReactKeyboardEvent<HTMLButtonElement>) {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;

    event.preventDefault();
    const target = event.key === 'ArrowDown' ? 'first' : 'last';

    if (open) {
      focusMenuItem(menuRef.current, target);
    } else {
      openMenu(target);
    }
  }

  function handleMenuKeyDown(event: ReactKeyboardEvent<HTMLDivElement>) {
    const items = getMenuItems(menuRef.current);
    if (items.length === 0) return;

    const currentIndex =
      document.activeElement instanceof HTMLElement ? items.indexOf(document.activeElement) : -1;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      const nextIndex = currentIndex === -1 ? 0 : (currentIndex + 1) % items.length;
      items[nextIndex]?.focus();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      const previousIndex =
        currentIndex === -1 ? items.length - 1 : (currentIndex - 1 + items.length) % items.length;
      items[previousIndex]?.focus();
    } else if (event.key === 'Home') {
      event.preventDefault();
      items[0]?.focus();
    } else if (event.key === 'End') {
      event.preventDefault();
      items[items.length - 1]?.focus();
    } else if (event.key === 'Tab') {
      closeMenu(true);
    }
  }

  return {
    open,
    containerRef,
    triggerRef,
    menuRef,
    handleTriggerClick,
    handleTriggerKeyDown,
    handleMenuKeyDown,
    closeMenu,
  };
}
