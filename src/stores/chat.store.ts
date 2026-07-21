import { defineStore } from 'pinia'
import { api } from '@/lib/api-client'
import type { ChatApiResponse, ChatMessage, Conversation, ConversationDetailResponse } from '@/types'

export const useChatStore = defineStore('chat', {
  state: () => ({
    conversations: [] as Conversation[],
    currentConversation: null as Conversation | null,
    messages: [] as ChatMessage[],
    loading: false,
    error: '',
  }),
  actions: {
    async loadConversations() {
      this.loading = true
      this.error = ''
      try {
        this.conversations = await api<Conversation[]>('/api/conversations')
      } catch (cause) {
        this.error = cause instanceof Error ? cause.message : 'No se pudieron cargar tus conversaciones.'
      } finally {
        this.loading = false
      }
    },

    async createConversation() {
      this.loading = true
      this.error = ''
      try {
        const conversation = await api<Conversation>('/api/conversations', {
          method: 'POST',
          body: JSON.stringify({ title: 'Nueva orientación' }),
        })
        this.conversations.unshift(conversation)
        this.currentConversation = conversation
        this.messages = []
        return conversation
      } catch (cause) {
        this.error = cause instanceof Error ? cause.message : 'No se pudo crear la conversación.'
        return null
      } finally {
        this.loading = false
      }
    },

    async openConversation(id: string) {
      this.loading = true
      this.error = ''
      try {
        const detail = await api<ConversationDetailResponse>(`/api/conversations/${id}`)
        this.currentConversation = { id: detail.id, title: detail.title, updatedAt: detail.updatedAt }
        this.messages = detail.messages
      } catch (cause) {
        this.error = cause instanceof Error ? cause.message : 'No se pudo abrir la conversación.'
      } finally {
        this.loading = false
      }
    },

    async sendMessage(content: string) {
      if (!this.currentConversation) {
        const conversation = await this.createConversation()
        if (!conversation) return
      }

      const now = new Date().toISOString()
      const userMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: 'user',
        content,
        createdAt: now,
      }
      this.messages.push(userMessage)
      this.loading = true
      this.error = ''

      try {
        const response = await api<ChatApiResponse>('/api/ai/chat', {
          method: 'POST',
          body: JSON.stringify({
            conversationId: this.currentConversation?.id,
            message: content,
            locale: 'es-EC',
          }),
        })
        const conversation: Conversation = {
          id: response.conversation.id,
          title: content.slice(0, 42),
          updatedAt: now,
        }
        this.currentConversation = conversation
        this.conversations = [
          conversation,
          ...this.conversations.filter((item) => item.id !== conversation.id),
        ]
        this.messages.push({
          id: crypto.randomUUID(),
          role: 'assistant',
          content: response.reply,
          createdAt: now,
          priority: response.case.priority,
          services: response.services,
          sources: response.sources,
        })
      } catch (cause) {
        this.error = cause instanceof Error ? cause.message : 'No se pudo completar la orientación.'
      } finally {
        this.loading = false
      }
    },
  },
})
