import type { Metadata } from 'next'

import { ChatShell } from '@/components/sections/ChatShell'

export const metadata: Metadata = {
  title: 'AI-Chat',
  description: 'Ask the GALVA.AI electroplating assistant anything about galvanic processes.',
}

export default function ChatPage() {
  return <ChatShell />
}
