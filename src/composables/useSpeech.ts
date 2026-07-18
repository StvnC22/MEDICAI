import { ref } from 'vue'

export function useSpeech() {
  const speaking = ref(false)
  const speak = (text: string) => {
    if (!('speechSynthesis' in window)) return
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = 'es-EC'
    utterance.onend = () => { speaking.value = false }
    speaking.value = true
    window.speechSynthesis.speak(utterance)
  }
  const stop = () => { window.speechSynthesis?.cancel(); speaking.value = false }
  return { speaking, speak, stop }
}
