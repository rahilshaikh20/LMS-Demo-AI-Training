export const LMS_DATA_CHANGED = 'lms:data-changed'

export function notifyDataChanged() {
  window.dispatchEvent(new CustomEvent(LMS_DATA_CHANGED))
}

export function subscribeDataChanged(handler) {
  window.addEventListener(LMS_DATA_CHANGED, handler)
  return () => window.removeEventListener(LMS_DATA_CHANGED, handler)
}
