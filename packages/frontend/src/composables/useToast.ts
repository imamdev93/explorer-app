import { ref, readonly } from "vue";

export type ToastType = "success" | "error" | "info" | "warning";

interface Toast {
  message: string;
  type: ToastType;
  id: number;
}

const toasts = ref<Toast[]>([]);
let nextId = 1;

export function useToast() {
  function showToast(
    message: string,
    type: ToastType = "info",
    duration = 3000,
  ) {
    const id = nextId++;
    const toast: Toast = { message, type, id };
    toasts.value.push(toast);

    if (duration > 0) {
      setTimeout(() => {
        removeToast(id);
      }, duration);
    }
  }

  function removeToast(id: number) {
    const index = toasts.value.findIndex((t) => t.id === id);
    if (index !== -1) {
      toasts.value.splice(index, 1);
    }
  }

  return {
    toasts: readonly(toasts),
    showToast,
    removeToast,
  };
}
