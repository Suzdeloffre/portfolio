// useModal.js — Manages open/close state and focus trap for modals
import { ref, nextTick } from 'vue'

export function useModal() {
  const isOpen = ref(false)
  // Store the element that triggered the modal to restore focus on close
  let triggerEl = null

  async function openModal(trigger) {
    triggerEl = trigger || document.activeElement
    isOpen.value = true
    await nextTick()
    // Move focus inside the modal dialog
    const dialog = document.querySelector('[role="dialog"]')
    if (dialog) {
      const focusable = dialog.querySelector(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      )
      focusable?.focus()
    }
  }

  function closeModal() {
    isOpen.value = false
    // Return focus to the element that opened the modal
    nextTick(() => triggerEl?.focus())
  }

  // Trap Tab key inside the modal
  function trapFocus(event) {
    if (!isOpen.value || event.key !== 'Tab') return
    const dialog = document.querySelector('[role="dialog"]')
    if (!dialog) return

    const focusableEls = dialog.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    )
    const first = focusableEls[0]
    const last = focusableEls[focusableEls.length - 1]

    if (event.shiftKey) {
      if (document.activeElement === first) {
        event.preventDefault()
        last.focus()
      }
    } else {
      if (document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
  }

  return { isOpen, openModal, closeModal, trapFocus }
}
