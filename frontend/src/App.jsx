import { useState, useEffect, useCallback } from 'react'
import TopNav from './components/TopNav'
import Sidebar from './components/Sidebar'
import ChatArea from './components/ChatArea'
import ChatInput from './components/ChatInput'
import DocumentButton from './components/DocumentButton'
import DocumentDrawer from './components/DocumentDrawer'
import AuthScreen from './components/AuthScreen'
import {
  fetchChats,
  groupChatsByDate,
  createChat,
  fetchMessages,
  sendMessage,
  fetchDocuments,
  uploadDocument,
  getStoredUser,
  logout as apiLogout,
} from './services/api'

export default function App() {
  const [user, setUser] = useState(() => getStoredUser())
  const [chats, setChats] = useState([])
  const [activeChatId, setActiveChatId] = useState(null)
  const [messages, setMessages] = useState([])
  const [isTyping, setIsTyping] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [documents, setDocuments] = useState([])
  const [selectedDocIds, setSelectedDocIds] = useState([])
  const [isUploading, setIsUploading] = useState(false)
  const [bootError, setBootError] = useState('')

  const chatGroups = groupChatsByDate(chats)

  // Bootstrap once we have a logged-in user: load chats (creating one if
  // none exist yet) and load the document list.
  useEffect(() => {
    if (!user) return

    let cancelled = false

    async function bootstrap() {
      try {
        const [chatList, docList] = await Promise.all([fetchChats(), fetchDocuments()])
        if (cancelled) return

        setDocuments(docList)

        if (chatList.length === 0) {
          const newChat = await createChat('New Chat')
          if (cancelled) return
          setChats([newChat])
          setActiveChatId(newChat.id)
        } else {
          setChats(chatList)
          setActiveChatId(chatList[0].id)
        }
      } catch (err) {
        if (cancelled) return
        // Most likely an expired/invalid token — send back to login.
        setBootError(err.message)
        handleLogout()
      }
    }

    bootstrap()
    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user])

  useEffect(() => {
    if (!activeChatId) return
    fetchMessages(activeChatId).then(setMessages).catch(() => setMessages([]))
  }, [activeChatId])

  const handleSend = useCallback(
    async (text) => {
      if (!activeChatId) return
      const userMsg = { id: `u-${Date.now()}`, role: 'user', content: text }
      setMessages((prev) => [...prev, userMsg])
      setIsTyping(true)
      try {
        const reply = await sendMessage(activeChatId, text, selectedDocIds)
        setMessages((prev) => [...prev, reply])
      } catch (err) {
        setMessages((prev) => [
          ...prev,
          { id: `err-${Date.now()}`, role: 'assistant', content: `Something went wrong: ${err.message}` },
        ])
      } finally {
        setIsTyping(false)
      }
    },
    [activeChatId, selectedDocIds]
  )

  const handleAttach = useCallback(async (file) => {
    setIsUploading(true)
    try {
      const doc = await uploadDocument(file)
      setDocuments((prev) => [doc, ...prev])
      setSelectedDocIds((prev) => (prev.includes(doc.id) ? prev : [...prev, doc.id]))
      setMessages((prev) => [
        ...prev,
        {
          id: `sys-${Date.now()}`,
          role: 'assistant',
          content: `**${doc.name}** uploaded and added to your selected documents.`,
        },
      ])
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { id: `sys-${Date.now()}`, role: 'assistant', content: `Couldn't upload that file: ${err.message}` },
      ])
    } finally {
      setIsUploading(false)
    }
  }, [])

  async function handleNewChat() {
    const newChat = await createChat('New Chat')
    setChats((prev) => [newChat, ...prev])
    setActiveChatId(newChat.id)
    setMessages([])
  }

  function handleLogout() {
    apiLogout()
    setUser(null)
    setChats([])
    setActiveChatId(null)
    setMessages([])
    setDocuments([])
    setSelectedDocIds([])
  }

  if (!user) {
    return <AuthScreen onAuthenticated={(auth) => setUser({ id: auth.userId, name: auth.name, email: auth.email })} />
  }

  return (
    <div className="h-screen w-screen flex flex-col bg-canvas overflow-hidden">
      <TopNav user={user} />

      <div className="flex-1 flex min-h-0">
        <Sidebar
          chatHistory={chatGroups}
          activeChatId={activeChatId}
          onSelectChat={setActiveChatId}
          onNewChat={handleNewChat}
          user={user}
          onLogout={handleLogout}
        />

        <main className="flex-1 flex flex-col min-w-0 relative">
          <ChatArea messages={messages} isTyping={isTyping} onPromptSelect={handleSend} />

          <div className="px-6 pb-6 pt-2">
            <div className="max-w-3xl mx-auto">
              <div className="flex justify-end mb-2">
                <DocumentButton
                  selectedCount={selectedDocIds.length}
                  open={drawerOpen}
                  onClick={() => setDrawerOpen((v) => !v)}
                />
              </div>
              <ChatInput
                onSend={handleSend}
                onAttach={handleAttach}
                disabled={isTyping || isUploading || !activeChatId}
              />
            </div>
          </div>

          <DocumentDrawer
            open={drawerOpen}
            onClose={() => setDrawerOpen(false)}
            documents={documents}
            selectedIds={selectedDocIds}
            onApply={setSelectedDocIds}
          />
        </main>
      </div>
    </div>
  )
}
