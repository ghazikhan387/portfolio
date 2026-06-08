import { useState } from 'react'
import { useMessages, markMessageAsRead, deleteMessage } from '../../hooks/useMessages'
import { Modal } from '../../components/ui/Modal'
import { ConfirmDialog } from '../../components/ui/ConfirmDialog'
import { Spinner } from '../../components/ui/Spinner'

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function Messages() {
  const { messages, loading, error, refetch } = useMessages()
  const [selectedMessage, setSelectedMessage] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deleting, setDeleting] = useState(false)

  async function handleOpen(message) {
    setSelectedMessage(message)
    if (!message.is_read) {
      await markMessageAsRead(message.id)
      refetch()
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return
    setDeleting(true)
    try {
      await deleteMessage(deleteTarget.id)
      setDeleteTarget(null)
      if (selectedMessage?.id === deleteTarget.id) {
        setSelectedMessage(null)
      }
      refetch()
    } catch {
      // silent
    }
    setDeleting(false)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Spinner size="lg" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="p-4 rounded bg-error/5 border border-error/20 text-error text-body-md">
        Failed to load messages: {error}
      </div>
    )
  }

  return (
    <div>
      <h1 className="text-headline-lg text-on-surface mb-2">Messages</h1>
      <p className="text-body-md text-on-surface-variant mb-6">
        {messages.filter((m) => !m.is_read).length} unread
      </p>

      {messages.length === 0 ? (
        <div className="text-center py-16">
          <span className="material-symbols-outlined text-5xl text-on-surface-variant/40 mb-3">inbox</span>
          <p className="text-body-md text-on-surface-variant">No messages yet.</p>
        </div>
      ) : (
        <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/50 overflow-hidden">
          <div className="hidden md:grid grid-cols-[1fr_1fr_2fr_auto] gap-4 px-5 py-3 bg-surface-container text-caption text-on-surface-variant uppercase tracking-wider border-b border-outline-variant/50">
            <span>Name</span>
            <span>Email</span>
            <span>Message</span>
            <span>Actions</span>
          </div>
          {messages.map((message) => (
            <div
              key={message.id}
              className="grid grid-cols-1 md:grid-cols-[1fr_1fr_2fr_auto] gap-2 md:gap-4 px-5 py-4 border-b border-outline-variant/30 last:border-b-0 hover:bg-surface-container-low transition-colors cursor-pointer"
              onClick={() => handleOpen(message)}
            >
              <div className="flex items-center gap-2">
                {!message.is_read && (
                  <span className="w-2 h-2 rounded-full bg-primary shrink-0" />
                )}
                <span className={`text-body-md ${!message.is_read ? 'font-semibold' : ''}`}>
                  {message.name}
                </span>
              </div>
              <span className="text-body-md text-on-surface-variant md:truncate">
                {message.email}
              </span>
              <span className="text-body-md text-on-surface-variant truncate">
                {message.message.slice(0, 80)}{message.message.length > 80 ? '…' : ''}
              </span>
              <div className="flex items-center gap-2">
                <span className="text-caption text-on-surface-variant md:hidden">
                  {formatDate(message.created_at)}
                </span>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    handleOpen(message)
                  }}
                  className="p-1 rounded hover:bg-surface-container text-on-surface-variant hover:text-on-surface transition-colors"
                  aria-label="View message"
                >
                  <span className="material-symbols-outlined text-[18px]">visibility</span>
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    setDeleteTarget(message)
                  }}
                  className="p-1 rounded hover:bg-surface-container text-on-surface-variant hover:text-error transition-colors"
                  aria-label="Delete message"
                >
                  <span className="material-symbols-outlined text-[18px]">delete</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal
        isOpen={!!selectedMessage}
        onClose={() => setSelectedMessage(null)}
        title="Message"
      >
        {selectedMessage && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-caption text-on-surface-variant uppercase tracking-wider">Name</p>
                <p className="text-body-md text-on-surface">{selectedMessage.name}</p>
              </div>
              <div>
                <p className="text-caption text-on-surface-variant uppercase tracking-wider">Date</p>
                <p className="text-body-md text-on-surface">{formatDate(selectedMessage.created_at)}</p>
              </div>
            </div>
            <div>
              <p className="text-caption text-on-surface-variant uppercase tracking-wider">Email</p>
              <a
                href={`mailto:${selectedMessage.email}`}
                className="text-body-md text-primary hover:underline"
              >
                {selectedMessage.email}
              </a>
            </div>
            <div>
              <p className="text-caption text-on-surface-variant uppercase tracking-wider mb-1">Message</p>
              <p className="text-body-md text-on-surface whitespace-pre-wrap">{selectedMessage.message}</p>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <a
                href={`mailto:${selectedMessage.email}`}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-label-mono text-primary hover:underline"
              >
                <span className="material-symbols-outlined text-[18px]">reply</span>
                Reply
              </a>
              <button
                onClick={() => {
                  setDeleteTarget(selectedMessage)
                  setSelectedMessage(null)
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-label-mono text-error hover:bg-error/5 rounded transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]">delete</span>
                Delete
              </button>
            </div>
          </div>
        )}
      </Modal>

      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete message"
        message={`Are you sure you want to delete the message from "${deleteTarget?.name}"? This action cannot be undone.`}
        isLoading={deleting}
      />
    </div>
  )
}
