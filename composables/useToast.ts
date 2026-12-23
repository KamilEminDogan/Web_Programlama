import { useUiStore } from '~/stores/ui'

/** Bildirim göstermek için kısa yol: const toast = useToast(); toast.success('Kaydedildi') */
export function useToast() {
  const ui = useUiStore()
  return {
    success: (message: string) => ui.showToast(message, 'success'),
    error: (message: string) => ui.showToast(message, 'error', 4500),
    info: (message: string) => ui.showToast(message, 'info'),
  }
}
