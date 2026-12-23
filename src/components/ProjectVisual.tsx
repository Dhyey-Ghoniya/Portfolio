import type { Project } from '../data';

export default function ProjectVisual({ project }: { project: Project }) {
  if (project.visual === 'notes') {
    return (
      <div className="pv pv-notes" aria-hidden="true">
        <div className="pv-browser">
          <div className="pv-browser-bar">
            <span className="window-dots">
              <span />
              <span />
              <span />
            </span>
            <span className="pv-url">smart-todo.app/review</span>
          </div>
          <div className="pv-notes-body">
            <aside className="pv-side">
              <span className="pv-mark">T</span>
              <span className="pv-side-item pv-side-item--active">▦</span>
              <span className="pv-side-item">▤</span>
              <span className="pv-side-item">✦</span>
            </aside>
            <div className="pv-notes-main">
              <div className="pv-notes-head">
                <div>
                  <span className="pv-kicker">Invoice.png · OCR done</span>
                  <strong>Preview – Edit – Approve</strong>
                </div>
                <span className="pv-pill pv-pill--lime">4 tasks</span>
              </div>
              <div className="pv-summary-card">
                <div className="pv-summary-top">
                  <span className="pv-ai-tag">✦ Local LLM · Ollama</span>
                  <span className="pv-mini">ready to review</span>
                </div>
                <p>
                  Vendor invoice detected. Due date and total found. Three follow-up actions
                  extracted from the document text.
                </p>
                <div className="pv-lines">
                  <i />
                  <i />
                  <i />
                </div>
              </div>
              <div className="pv-card-row">
                <div className="pv-flash-card">
                  <span>✓</span>
                  <p>Pay invoice by Friday</p>
                </div>
                <div className="pv-flash-card pv-flash-card--accent">
                  <span>✎</span>
                  <p>Follow up with vendor</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="pv-float-badge">✦ PDF · CSV · Images supported</div>
      </div>
    );
  }

  const appointments = [
    { initials: 'RS', name: 'Riya S. · Hair spa', status: 'Confirmed' },
    { initials: 'KP', name: 'Karan P. · Beard trim', status: 'In chair' },
    { initials: 'MJ', name: 'Meera J. · Facial', status: 'Confirmed' },
    { initials: 'AD', name: 'Amit D. · Haircut', status: 'Pending' },
  ];

  return (
    <div className="pv pv-salon" aria-hidden="true">
      <div className="pv-browser">
        <div className="pv-browser-bar">
          <span className="window-dots">
            <span />
            <span />
            <span />
          </span>
          <span className="pv-url">trimtech.app/owner</span>
        </div>
        <div className="pv-dash-body">
          <aside className="pv-side">
            <span className="pv-mark pv-mark--sky">TT</span>
            <span className="pv-side-item pv-side-item--active">▦</span>
            <span className="pv-side-item">⌁</span>
            <span className="pv-side-item">◎</span>
          </aside>
          <div className="pv-dash-main">
            <div className="pv-dash-head">
              <div>
                <span className="pv-kicker">Owner dashboard</span>
                <strong>Today at the salon</strong>
              </div>
              <span className="pv-pill pv-pill--sky">24 bookings</span>
            </div>
            <div className="pv-stat-row">
              <div className="pv-stat">
                <span>Revenue</span>
                <strong>₹18.4k</strong>
                <em>↑ 9%</em>
              </div>
              <div className="pv-stat">
                <span>In chair</span>
                <strong>3</strong>
                <em>live now</em>
              </div>
              <div className="pv-stat pv-stat--accent">
                <span>Open slots</span>
                <strong>6</strong>
                <em>today</em>
              </div>
            </div>
            <div className="pv-student-list">
              {appointments.map((appointment) => (
                <div className="pv-student" key={appointment.initials}>
                  <span className="pv-avatar">{appointment.initials}</span>
                  <span className="pv-student-name">{appointment.name}</span>
                  <span className="pv-mini pv-salon-status">{appointment.status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="pv-float-badge pv-float-badge--mint">✓ Real-time slot sync</div>
    </div>
  );
}
