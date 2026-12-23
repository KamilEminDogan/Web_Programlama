import { defineStore } from 'pinia'
import type { DrawerName, ModalName, Toast, ToastType } from '~/types'

/** Modal, çekmece (drawer) ve bildirim (toast) durumu. Aynı anda tek modal / tek çekmece açık olur. */
export const useUiStore = defineStore('ui', () => {
  const activeModal = ref<ModalName>(null)
  const modalPayload = ref<string | null>(null) // ör. hızlı önizlemede ürün slug'ı
  const activeDrawer = ref<DrawerName>(null)
  const toasts = ref<Toast[]>([])
  let nextToastId = 1

  function openModal(name: Exclude<ModalName, null>, payload: string | null = null): void {
    activeDrawer.value = null
    activeModal.value = name
    modalPayload.value = payload
  }

  function closeModal(): void {
    activeModal.value = null
    modalPayload.value = null
  }

  function openDrawer(name: Exclude<DrawerName, null>): void {
    activeModal.value = null
    activeDrawer.value = name
  }

  function closeDrawer(): void {
    activeDrawer.value = null
  }

  function showToast(message: string, type: ToastType = 'success', duration = 3000): void {
    const id = nextToastId++
    toasts.value.push({ id, message, type, duration })
    if (import.meta.client) setTimeout(() => dismissToast(id), duration)
  }

  function dismissToast(id: number): void {
    toasts.value = toasts.value.filter((t) => t.id !== id)
  }

  return { activeModal, modalPayload, activeDrawer, toasts, openModal, closeModal, openDrawer, closeDrawer, showToast, dismissToast }
})
