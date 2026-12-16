// Type definitions for @asimcreative/tiny-toast

export type ToastType = 'default' | 'success' | 'error' | 'info' | 'warning' | 'loading';

export type ToastPosition =
  | 'top-left'
  | 'top-center'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-center'
  | 'bottom-right'
  | 'top-start'
  | 'top-end'
  | 'bottom-start'
  | 'bottom-end';

export type ToastMessage = string | number | Node;

export interface ToastOptions {
  /** Reuse an id to update an existing toast instead of adding a new one. */
  id?: string | number;
  type?: ToastType;
  title?: string;
  position?: ToastPosition;
  /** Auto-dismiss delay in ms. 0 or Infinity keeps the toast until dismissed. */
  duration?: number;
  /** Keep the toast until it is dismissed. Same as duration: 0. */
  persistent?: boolean;
  /** Custom icon (text or a DOM node), or false to hide the icon. */
  icon?: string | Node | false;
  closeButton?: boolean;
  dismissOnClick?: boolean;
  swipeToDismiss?: boolean;
  /** Override the live region politeness picked from the type. */
  ariaLive?: 'polite' | 'assertive' | 'off';
  dir?: 'ltr' | 'rtl' | 'auto';
  lang?: string;
  className?: string;
  onDismiss?: (id: string) => void;
}

export interface ToasterLabels {
  /** Accessible name of the notification region. Default "Notifications". */
  region?: string;
  /** Accessible name of the close button. Default "Dismiss notification". */
  close?: string;
}

export interface ToasterOptions {
  position?: ToastPosition;
  /** Default duration for every type except loading. null uses per-type defaults. */
  duration?: number | null;
  /** Visible toasts per position. 0 means no limit. Default 3. */
  maxVisible?: number;
  /** What happens past maxVisible: drop the oldest or queue the new one. */
  overflow?: 'dismiss' | 'queue';
  closeButton?: boolean;
  dismissOnClick?: boolean;
  swipeToDismiss?: boolean;
  pauseOnHover?: boolean;
  pauseOnFocus?: boolean;
  theme?: 'auto' | 'light' | 'dark';
  /** 'auto' follows <html dir>. */
  dir?: 'auto' | 'ltr' | 'rtl';
  /** Keyboard shortcut that focuses the newest toast, or false. Default 'alt+t'. */
  hotkey?: string | false;
  className?: string;
  injectStyles?: boolean;
  /** CSP nonce for the injected <style> tag. */
  nonce?: string;
  /** Element the regions are appended to. Default document.body. */
  root?: HTMLElement | null;
  labels?: ToasterLabels;
}

export type PromiseMessage<T> = ToastMessage | null | false | ((value: T) => ToastMessage | null | false);

export interface PromiseMessages<T> {
  loading?: ToastMessage;
  success?: PromiseMessage<T>;
  error?: PromiseMessage<any>;
}

type Shortcut = (message: ToastMessage, options?: Omit<ToastOptions, 'type'>) => string;

export interface Toaster {
  (message: ToastMessage, options?: ToastOptions): string;
  show(message: ToastMessage, options?: ToastOptions): string;
  success: Shortcut;
  error: Shortcut;
  info: Shortcut;
  warning: Shortcut;
  loading: Shortcut;
  promise<T>(promise: Promise<T> | (() => Promise<T>), messages: PromiseMessages<T>, options?: ToastOptions): Promise<T>;
  /** Change any option of an open toast. Returns false if it is gone. */
  update(id: string | number, patch: ToastOptions & { message?: ToastMessage }): boolean;
  /** Dismiss one toast, or all of them when called without an id. */
  dismiss(id?: string | number): void;
  isActive(id: string | number): boolean;
  configure(options: ToasterOptions): Toaster;
  /** Remove every toast, region and listener. */
  destroy(): void;
}

export function createToaster(options?: ToasterOptions): Toaster;
export const toast: Toaster;
export default toast;
