import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getProjects } from '../../services/projectService.js';
import { getInquiries } from '../../services/inquiryService.js';

export default function Dashboard() {
  const [messages, setMessages] = useState([]);
  const [projects, setProjects] = useState([]);
  useEffect(() => {
    getInquiries().then(setMessages).catch(() => setMessages([]));
    getProjects().then(setProjects).catch(() => setProjects([]));
  }, []);

  const cards = [
    ['Total projects', String(projects.length), '▦'],
    ['New messages', String(messages.length), '✉'],
    ['Profile views', '1,284', '◉'],
    ['Availability', 'Open', '●'],
  ];

  return (
    <div className="admin-page">
      <header className="admin-page-header">
        <div><p>Overview</p><h1>Good to see you, Muhammad.</h1></div>
        <Link className="admin-button" to="/admin/projects">+ Add project</Link>
      </header>
      <section className="stat-cards">
        {cards.map(([label, value, icon]) => (
          <article key={label}><span className="stat-icon">{icon}</span><div><small>{label}</small><strong>{value}</strong></div></article>
        ))}
      </section>
      <section className="admin-panels">
        <article className="admin-panel">
          <header><div><p>Recent activity</p><h2>Latest messages</h2></div><Link to="/admin/messages">View all</Link></header>
          {messages.length === 0 ? (
            <div className="empty-state"><span>✉</span><p>No new client messages yet.</p></div>
          ) : messages.slice(0, 4).map((message) => (
            <div className="activity-row" key={message.id}><span>{message.name?.charAt(0) || 'C'}</span><div><strong>{message.name}</strong><p>{message.project}</p></div><time>{message.createdAt ? new Date(message.createdAt).toLocaleDateString() : message.date}</time></div>
          ))}
        </article>
        <article className="admin-panel">
          <header><div><p>Portfolio</p><h2>Quick actions</h2></div></header>
          <div className="quick-actions">
            <Link to="/"><span>↗</span><div><strong>View website</strong><small>Open public portfolio</small></div></Link>
            <Link to="/admin/settings"><span>⚙</span><div><strong>Edit profile</strong><small>Update portfolio details</small></div></Link>
          </div>
        </article>
      </section>
    </div>
  );
}