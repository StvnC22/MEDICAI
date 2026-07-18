import { defineStore } from 'pinia'
import { api } from '@/lib/api-client'
import { DEMO_SERVICES } from '@/lib/constants'
import type { ChatApiResponse, ChatMessage, Conversation } from '@/types'

const demoReply = 'Puedo darte orientación general para acceder a servicios. Esta información no reemplaza la evaluación de un profesional. ¿En qué sector o ciudad te encuentras?'

export const useChatStore = defineStore('chat', {
  state: () => ({ conversations: [] as Conversation[], currentConversation: null as Conversation | null, messages: [] as ChatMessage[], loading: false, error: '' }),
  actions: {
    async loadConversations() { try { this.conversations = await api<Conversation[]>('/api/conversations') } catch { this.conversations = this.conversations.length ? this.conversations : [] } },
    async createConversation() { const conversation: Conversation = { id: crypto.randomUUID(), title: 'Nueva conversación', updatedAt: new Date().toISOString() }; this.conversations.unshift(conversation); this.currentConversation = conversation; this.messages = []; return conversation },
    async openConversation(id: string) { const found = this.conversations.find((item) => item.id === id); if (found) this.currentConversation = found },
    async sendMessage(content: string) {
      if (!this.currentConversation) await this.createConversation()
      const now = new Date().toISOString(); this.messages.push({ id: crypto.randomUUID(), role: 'user', content, createdAt: now }); this.loading = true; this.error = ''
      try {
        const response = await api<ChatApiResponse>('/api/ai/chat', { method: 'POST', body: JSON.stringify({ conversationId: this.currentConversation?.id, message: content, locale: 'es-EC' }) })
        this.currentConversation = { id: response.conversation.id, title: content.slice(0, 42), updatedAt: now }
        this.messages.push({ id: crypto.randomUUID(), role: 'assistant', content: response.reply, createdAt: now, priority: response.case.priority, services: response.services, sources: response.sources })
      } catch {
        this.messages.push({ id: crypto.randomUUID(), role: 'assistant', content: demoReply, createdAt: now, priority: 'PREVENTIVE', services: content.toLowerCase().includes('centro') ? DEMO_SERVICES : [] })
      } finally { this.loading = false }
    },
  },
})
