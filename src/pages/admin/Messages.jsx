import { useEffect, useState } from 'react';
import { deleteInquiry, getInquiries, updateInquiryStatus } from '../../services/inquiryService.js';

export default function Messages() {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    getInquiries().then(setMessages).catch(() => setMessages([]));
  }, []);

  const removeMessage = async (id) => {
    await deleteInquiry(id);
    setMessages((items) => items.filter((message) => message.id !== id));
  };

  const changeStatus = async (id, status) => {
    const updated = await updateInquiryStatus(id, status);
    setMessages((items) => items.map((message) => message.id === id ? updated : message));
  };

  return (
    <div className="admin-page">
      <header className="admin-page-header">
        <div><p>Inbox</p><h1>Client messages</h1></div>
        <span className="count-badge">{messages.length} total</span>
      </header>
      <section className="message-list">
        {messages.length === 0 ? (
          <div className="admin-panel empty-state"><span>✉</span><h2>No messages yet</h2><p>Contact form submissions will appear here.</p></div>
        ) : messages.map((message) => (
          <article className="message-card" key={message.id}>
            <div className="message-avatar">{message.name?.charAt(0) || 'C'}</div>
            <div className="message-content">
              <header><div><strong>{message.name}</strong><a href={`mailto:${message.email}`}>{message.email}</a></div><time>{message.createdAt ? new Date(message.createdAt).toLocaleString() : message.date}</time></header>
              <span className="message-service">{message.project}</span>
              <p>{message.message}</p>
              <div className="message-actions">
                <select
                  aria-label="Message status"
                  value={message.status || 'new'}
                  onChange={(event) => changeStatus(message.id, event.target.value)}
                >
                  <option value="new">New</option>
                  <option value="read">Read</option>
                  <option value="replied">Replied</option>
                  <option value="closed">Closed</option>
                </select>
                <a href={`mailto:${message.email}`}>Reply</a>
                <button type="button" onClick={() => removeMessage(message.id)}>Delete</button>
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}