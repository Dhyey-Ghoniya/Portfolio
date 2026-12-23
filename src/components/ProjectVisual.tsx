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
            <span className="pv-url">neuro-notes.app/workspace</span>
          </div>
          <div className="pv-notes-body">
            <aside className="pv-side">
              <span className="pv-mark">N</span>
              <span className="pv-side-item pv-side-item--active">▦</span>
              <span className="pv-side-item">▤</span>
              <span className="pv-side-item">✦</span>
            </aside>
            <div className="pv-notes-main">
              <div className="pv-notes-head">
                <div>
                  <span className="pv-kicker">Operating Systems</span>
                  <strong>Unit 3 · Deadlocks</strong>
                </div>
                <span className="pv-pill pv-pill--lime">24 pages</span>
              </div>
              <div className="pv-summary-card">
                <div className="pv-summary-top">
                  <span className="pv-ai-tag">✦ AI summary</span>
                  <span className="pv-mini">2 min read</span>
                </div>
                <p>
                  Deadlock needs four conditions at once — mutual exclusion, hold and wait, no
                  preemption, circular wait.
                </p>
                <div className="pv-lines">
                  <i />
                  <i />
                  <i />
                </div>
              </div>
              <div className="pv-card-row">
                <div className="pv-flash-card">
                  <span>Q</span>
                  <p>What breaks a circular wait?</p>
                </div>
                <div className="pv-flash-card pv-flash-card--accent">
                  <span>A</span>
                  <p>Order resources globally.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="pv-float-badge">✦ 12 flashcards generated</div>
      </div>
    );
  }

  if (project.visual === 'dashboard') {
    const bars = [35, 60, 45, 80, 55, 95, 70, 40, 85, 65, 90, 75, 50, 100];
    return (
      <div className="pv pv-dashboard" aria-hidden="true">
        <div className="pv-browser">
          <div className="pv-browser-bar">
            <span className="window-dots">
              <span />
              <span />
              <span />
            </span>
            <span className="pv-url">codepulse.dev/overview</span>
          </div>
          <div className="pv-dash-body">
            <aside className="pv-side">
              <span className="pv-mark pv-mark--sky">CP</span>
              <span className="pv-side-item pv-side-item--active">◫</span>
              <span className="pv-side-item">⌁</span>
              <span className="pv-side-item">◎</span>
            </aside>
            <div className="pv-dash-main">
              <div className="pv-dash-head">
                <div>
                  <span className="pv-kicker">Good evening, Aarav</span>
                  <strong>Weekly pulse</strong>
                </div>
                <span className="pv-pill pv-pill--sky">+18% this week</span>
              </div>
              <div className="pv-stat-row">
                <div className="pv-stat">
                  <span>Commits</span>
                  <strong>42</strong>
                  <em>↑ 12%</em>
                </div>
                <div className="pv-stat">
                  <span>Problems</span>
                  <strong>18</strong>
                  <em>↑ 5</em>
                </div>
                <div className="pv-stat pv-stat--accent">
                  <span>Streak</span>
                  <strong>21d</strong>
                  <em>personal best</em>
                </div>
              </div>
              <div className="pv-chart-card">
                <div className="pv-chart-head">
                  <span>Daily activity</span>
                  <span className="pv-mini">last 14 days</span>
                </div>
                <div className="pv-bars">
                  {bars.map((height, index) => (
                    <i
                      key={index}
                      style={{ height: `${height}%` }}
                      className={index === 5 || index === 13 ? 'is-hot' : ''}
                    />
                  ))}
                </div>
              </div>
              <div className="pv-heat">
                {Array.from({ length: 28 }).map((_, index) => (
                  <i
                    key={index}
                    className={
                      index % 4 === 0 ? 'l3' : index % 3 === 0 ? 'l2' : index % 2 === 0 ? 'l1' : ''
                    }
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.visual === 'cart') {
    return (
      <div className="pv pv-cart" aria-hidden="true">
        <div className="pv-phone">
          <div className="pv-phone-head">
            <span className="pv-mark pv-mark--coral">C</span>
            <div>
              <strong>CampusCart</strong>
              <span>Verified students only</span>
            </div>
          </div>
          <div className="pv-search">Search textbooks, lamps…</div>
          <div className="pv-product-grid">
            <div className="pv-product">
              <div className="pv-product-img">
                <span>OS</span>
                <em>Textbook</em>
              </div>
              <strong>Operating Systems</strong>
              <span className="pv-price">₹350</span>
            </div>
            <div className="pv-product">
              <div className="pv-product-img pv-product-img--alt">
                <span>LMP</span>
                <em>Hostel gear</em>
              </div>
              <strong>Desk lamp</strong>
              <span className="pv-price">₹499</span>
            </div>
          </div>
        </div>
        <div className="pv-chat-bubble">
          <span className="pv-avatar">S</span>
          <div>
            <strong>Still available?</strong>
            <span>Usually replies in 5 min</span>
          </div>
        </div>
        <div className="pv-price-tag">
          ₹350 <span>·</span> like new
        </div>
      </div>
    );
  }

  if (project.visual === 'vision') {
    return (
      <div className="pv pv-vision" aria-hidden="true">
        <div className="pv-camera">
          <div className="pv-camera-top">
            <span className="pv-live">● LIVE</span>
            <span className="pv-mini">CAM 03 · East gate</span>
          </div>
          <div className="pv-scene">
            <div className="pv-cam-grid" />
            <div className="pv-worker">
              <div className="pv-worker-head">
                <span className="pv-helmet" />
              </div>
              <div className="pv-worker-body">
                <span className="pv-vest-line" />
              </div>
            </div>
            <div className="pv-bbox pv-bbox--head">
              <span>helmet · 0.97</span>
            </div>
            <div className="pv-bbox pv-bbox--vest">
              <span>safety vest · 0.94</span>
            </div>
            <div className="pv-scan-line" />
          </div>
          <div className="pv-camera-foot">
            <span>3 hazards monitored</span>
            <strong>17 FPS</strong>
          </div>
        </div>
        <div className="pv-alert">
          <span className="pv-alert-dot" /> All clear · Zone A
        </div>
      </div>
    );
  }

  if (project.visual === 'tracker') {
    return (
      <div className="pv pv-tracker" aria-hidden="true">
        <div className="pv-browser">
          <div className="pv-browser-bar">
            <span className="window-dots">
              <span />
              <span />
              <span />
            </span>
            <span className="pv-url">leettrace.app/review</span>
          </div>
          <div className="pv-tracker-body">
            <div className="pv-tracker-left">
              <span className="pv-kicker">Today&apos;s review</span>
              <div className="pv-streak">
                <strong>21</strong>
                <div>
                  <span>day streak</span>
                  <em>keep it alive</em>
                </div>
                <span className="pv-flame">▲</span>
              </div>
              <div className="pv-topic-list">
                <div>
                  <span>Graphs · BFS</span>
                  <i>
                    <b style={{ width: '82%' }} />
                  </i>
                </div>
                <div>
                  <span>Dynamic programming</span>
                  <i>
                    <b style={{ width: '58%' }} />
                  </i>
                </div>
                <div>
                  <span>Sliding window</span>
                  <i>
                    <b style={{ width: '91%' }} />
                  </i>
                </div>
              </div>
            </div>
            <div className="pv-tracker-right">
              <div className="pv-cal">
                <span className="pv-kicker">December</span>
                <div className="pv-cal-grid">
                  {Array.from({ length: 35 }).map((_, index) => (
                    <i
                      key={index}
                      className={
                        index % 5 === 0 ? 'l3' : index % 3 === 0 ? 'l2' : index % 2 === 0 ? 'l1' : ''
                      }
                    />
                  ))}
                </div>
              </div>
              <div className="pv-review-card">
                <span className="pv-pill pv-pill--amber">Due now</span>
                <strong>Course Schedule II</strong>
                <span className="pv-mini">Topological sort · 20 min</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const qrCells = [
    1, 1, 1, 0, 1, 1, 0, 1, 0, 1, 1, 1, 1, 1, 0, 0, 1, 0, 1, 1, 1, 0, 1, 1, 1,
  ];
  const students = [
    { initials: 'AS', name: 'Aarav S.', status: 'Present' },
    { initials: 'MK', name: 'Meera K.', status: 'Present' },
    { initials: 'RD', name: 'Rohan D.', status: 'Present' },
    { initials: 'IS', name: 'Isha S.', status: 'Absent' },
  ];

  return (
    <div className="pv pv-attend" aria-hidden="true">
      <div className="pv-browser">
        <div className="pv-browser-bar">
          <span className="window-dots">
            <span />
            <span />
            <span />
          </span>
          <span className="pv-url">smartattend.app/class/cs-301</span>
        </div>
        <div className="pv-attend-body">
          <div className="pv-attend-left">
            <span className="pv-kicker">CS 301 · Operating Systems</span>
            <div className="pv-attend-head">
              <strong>Attendance</strong>
              <span className="pv-pill pv-pill--mint">94% present</span>
            </div>
            <div className="pv-student-list">
              {students.map((student) => (
                <div className="pv-student" key={student.initials}>
                  <span className="pv-avatar">{student.initials}</span>
                  <span className="pv-student-name">{student.name}</span>
                  <span
                    className={
                      student.status === 'Present'
                        ? 'pv-status pv-status--present'
                        : 'pv-status pv-status--absent'
                    }
                  >
                    {student.status === 'Present' ? '✓' : '–'}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className="pv-qr-card">
            <span className="pv-kicker">Scan to mark</span>
            <div className="pv-qr">
              {qrCells.map((cell, index) => (
                <i key={index} className={cell ? 'on' : ''} />
              ))}
            </div>
            <span className="pv-mini">Code refreshes in 12s</span>
          </div>
        </div>
      </div>
      <div className="pv-float-badge pv-float-badge--mint">✓ 8 seconds average</div>
    </div>
  );
}
