import React, { useState, useEffect } from 'react';
import { apiService } from '../../services/api';
import { Button } from '../ui/Button';

interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: 'PENDING' | 'READ' | 'REPLIED';
  createdAt: string;
}

interface NotificationsSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NotificationsSidebar: React.FC<NotificationsSidebarProps> = ({
  isOpen,
  onClose
}) => {
  const [contacts, setContacts] = useState<ContactSubmission[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedContact, setSelectedContact] = useState<ContactSubmission | null>(null);
  const [replyMessage, setReplyMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [isDeleting, setIsDeleting] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      loadContacts();
    }
  }, [isOpen]);

  const loadContacts = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await apiService.get<{ success: boolean; data: ContactSubmission[] }>('/contact/submissions');
      setContacts(response.data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load contacts');
    } finally {
      setIsLoading(false);
    }
  };

  const handleMarkAsRead = async (id: string) => {
    try {
      await apiService.patch(`/contact/submissions/${id}/read`, {});
      setContacts(prev => prev.map(c => 
        c.id === id ? { ...c, status: 'READ' as const } : c
      ));
    } catch (err) {
      console.error('Failed to mark as read:', err);
    }
  };

  const handleReply = async (contact: ContactSubmission) => {
    if (!replyMessage.trim()) return;
    
    setIsSending(true);
    try {
      await apiService.post(`/contact/submissions/${contact.id}/reply`, {
        message: replyMessage,
        toEmail: contact.email,
        toName: contact.name
      });
      setContacts(prev => prev.map(c => 
        c.id === contact.id ? { ...c, status: 'REPLIED' as const } : c
      ));
      setReplyMessage('');
      setSelectedContact(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to send reply');
    } finally {
      setIsSending(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this message?')) return;
    
    setIsDeleting(id);
    try {
      await apiService.delete(`/contact/submissions/${id}`);
      setContacts(prev => prev.filter(c => c.id !== id));
      if (selectedContact?.id === id) {
        setSelectedContact(null);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete message');
    } finally {
      setIsDeleting(null);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'PENDING':
        return <span className="px-2 py-0.5 text-xs bg-yellow-100 text-yellow-800 rounded-full">New</span>;
      case 'READ':
        return <span className="px-2 py-0.5 text-xs bg-blue-100 text-blue-800 rounded-full">Read</span>;
      case 'REPLIED':
        return <span className="px-2 py-0.5 text-xs bg-green-100 text-green-800 rounded-full">Replied</span>;
      default:
        return null;
    }
  };

  const pendingCount = contacts.filter(c => c.status === 'PENDING').length;

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed top-0 right-0 h-full w-full sm:w-96 bg-white shadow-xl z-50 
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : 'translate-x-full'}
      `}>
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b bg-barqata-green text-white">
          <div className="flex items-center gap-2">
            <span className="text-xl">📬</span>
            <h2 className="text-lg font-semibold">Contact Messages</h2>
            {pendingCount > 0 && (
              <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
                {pendingCount}
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-white/20 rounded transition-colors"
          >
            <span className="text-xl">×</span>
          </button>
        </div>

        {/* Content */}
        <div className="h-[calc(100%-64px)] overflow-hidden flex flex-col">
          {isLoading ? (
            <div className="flex items-center justify-center h-full">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-barqata-green"></div>
            </div>
          ) : error ? (
            <div className="p-4">
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg">
                {error}
              </div>
              <Button onClick={loadContacts} className="mt-4 w-full">
                Retry
              </Button>
            </div>
          ) : selectedContact ? (
            /* Detail View */
            <div className="flex flex-col h-full">
              <div className="p-4 border-b">
                <button
                  onClick={() => setSelectedContact(null)}
                  className="text-sm text-barqata-green hover:underline flex items-center gap-1"
                >
                  ← Back to list
                </button>
              </div>
              
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-lg">{selectedContact.name}</h3>
                    <p className="text-sm text-gray-600">{selectedContact.email}</p>
                  </div>
                  {getStatusBadge(selectedContact.status)}
                </div>

                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-sm font-medium text-gray-700 mb-1">Subject</p>
                  <p className="text-gray-900">{selectedContact.subject}</p>
                </div>

                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-sm font-medium text-gray-700 mb-1">Message</p>
                  <p className="text-gray-900 whitespace-pre-wrap">{selectedContact.message}</p>
                </div>

                <p className="text-xs text-gray-500">
                  Received: {new Date(selectedContact.createdAt).toLocaleString()}
                </p>

                {/* Reply Form */}
                <div className="border-t pt-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Reply to {selectedContact.name}
                  </label>
                  <textarea
                    value={replyMessage}
                    onChange={(e) => setReplyMessage(e.target.value)}
                    placeholder="Type your reply..."
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-barqata-green focus:border-barqata-green"
                  />
                  <div className="flex gap-2 mt-3">
                    <Button
                      onClick={() => handleReply(selectedContact)}
                      isLoading={isSending}
                      disabled={!replyMessage.trim()}
                      className="flex-1"
                    >
                      Send Reply
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => handleDelete(selectedContact.id)}
                      isLoading={isDeleting === selectedContact.id}
                      className="text-red-600 border-red-300 hover:bg-red-50"
                    >
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ) : contacts.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-500">
              <span className="text-4xl mb-2">📭</span>
              <p>No messages yet</p>
            </div>
          ) : (
            /* List View */
            <div className="flex-1 overflow-y-auto">
              {contacts.map((contact) => (
                <div
                  key={contact.id}
                  onClick={() => {
                    setSelectedContact(contact);
                    if (contact.status === 'PENDING') {
                      handleMarkAsRead(contact.id);
                    }
                  }}
                  className={`
                    p-4 border-b cursor-pointer hover:bg-gray-50 transition-colors
                    ${contact.status === 'PENDING' ? 'bg-yellow-50' : ''}
                  `}
                >
                  <div className="flex items-start justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">{contact.name}</span>
                      {getStatusBadge(contact.status)}
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(contact.id);
                      }}
                      disabled={isDeleting === contact.id}
                      className="text-gray-400 hover:text-red-500 transition-colors p-1"
                    >
                      {isDeleting === contact.id ? '...' : '🗑️'}
                    </button>
                  </div>
                  <p className="text-sm text-gray-600 truncate">{contact.subject}</p>
                  <p className="text-xs text-gray-400 mt-1">
                    {new Date(contact.createdAt).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
};
