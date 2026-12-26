import type { Project } from '../data';

const competencies = [
  { label: 'Technical', value: 78 },
  { label: 'Communication', value: 65 },
  { label: 'Structure', value: 84 },
];

const pizzaLayers = [
  { tag: 'B', plan: 'Thin crust base', meta: 'selected' },
  { tag: 'S', plan: 'Peri peri sauce', meta: 'spicy' },
  { tag: 'C', plan: 'Mozzarella cheese', meta: 'extra' },
  { tag: 'T', plan: 'Capsicum, corn, olives', meta: '5 toppings' },
];

const robotSensors = [
  { tag: 'U', plan: 'Ultrasonic sensor', meta: '24 cm' },
  { tag: 'L', plan: 'IR sensor left', meta: 'clear' },
  { tag: 'R', plan: 'IR sensor right', meta: 'clear' },
];

const salonBookings = [
  { tag: '10', plan: 'Aarav · Haircut', meta: '10:00 AM' },
  { tag: '11', plan: 'Meera · Hair spa', meta: '11:30 AM' },
  { tag: '13', plan: 'Rohan · Beard trim', meta: '1:00 PM' },
];

const tripDays = [
  { tag: 'D1', plan: 'Palolem beach → sunset point', meta: '2 stops · 14 km' },
  { tag: 'D2', plan: 'Fort Aguada → river cruise', meta: '3 stops · 22 km' },
  { tag: 'D3', plan: 'Fontainhas walk → local market', meta: '2 stops · 9 km' },
];

export default function ProjectVisual({ project }: { project: Project }) {
  if (project.logo) {
    return (
      <div className="pv pv-logo" aria-hidden="true">
        <span className="pv-logo-plate" style={{ background: project.logoBg }}>
          <img src={project.logo} alt="" loading="lazy" decoding="async" />
        </span>
      </div>
    );
  }

  if (project.image) {
    return (
      <div className="pv pv-photo" aria-hidden="true">
        <img src={project.image} alt="" loading="lazy" decoding="async" />
      </div>
    );
  }

  if (project.visual === 'interview') {
    return (
      <div className="pv pv-interview" aria-hidden="true">
        <div className="pv-browser">
          <div className="pv-browser-bar">
            <span className="window-dots">
              <span />
              <span />
              <span />
            </span>
            <span className="pv-url">ace-the-interview-ai.vercel.app/dashboard</span>
          </div>
          <div className="pv-dash-body">
            <aside className="pv-side">
              <span className="pv-mark pv-mark--violet">AI</span>
              <span className="pv-side-item pv-side-item--active">▦</span>
              <span className="pv-side-item">◉</span>
              <span className="pv-side-item">▤</span>
            </aside>
            <div className="pv-dash-main">
              <div className="pv-dash-head">
                <div>
                  <span className="pv-kicker">Interview readiness</span>
                  <strong>Mock interview · Full-stack</strong>
                </div>
                <span className="pv-pill pv-pill--violet">72% ready</span>
              </div>
              <div className="pv-stat-row">
                <div className="pv-stat">
                  <span>Technical</span>
                  <strong>78%</strong>
                  <em>↑ 6%</em>
                </div>
                <div className="pv-stat">
                  <span>Clarity</span>
                  <strong>8.1</strong>
                  <em>voice score</em>
                </div>
                <div className="pv-stat pv-stat--accent">
                  <span>Resume match</span>
                  <strong>86%</strong>
                  <em>ATS ready</em>
                </div>
              </div>
              <div className="pv-score-list">
                {competencies.map((item) => (
                  <div className="pv-score-row" key={item.label}>
                    <span>{item.label}</span>
                    <i>
                      <b style={{ width: `${item.value}%` }} />
                    </i>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="pv-float-badge pv-float-badge--violet">
          ✦ Voice analysis · Resume intelligence
        </div>
      </div>
    );
  }

  if (project.visual === 'salon') {
    return (
      <div className="pv pv-salon" aria-hidden="true">
        <div className="pv-browser">
          <div className="pv-browser-bar">
            <span className="window-dots">
              <span />
              <span />
              <span />
            </span>
            <span className="pv-url">trim-tech-salon-automation-system.vercel.app/owner</span>
          </div>
          <div className="pv-dash-body">
            <aside className="pv-side">
              <span className="pv-mark pv-mark--sky">TT</span>
              <span className="pv-side-item pv-side-item--active">▦</span>
              <span className="pv-side-item">◉</span>
              <span className="pv-side-item">▤</span>
            </aside>
            <div className="pv-dash-main">
              <div className="pv-dash-head">
                <div>
                  <span className="pv-kicker">Owner dashboard · Today</span>
                  <strong>TrimTech Salon</strong>
                </div>
                <span className="pv-pill pv-pill--sky">₹18.4k today</span>
              </div>
              <div className="pv-stat-row">
                <div className="pv-stat">
                  <span>Bookings</span>
                  <strong>12</strong>
                  <em>confirmed</em>
                </div>
                <div className="pv-stat">
                  <span>Staff</span>
                  <strong>4</strong>
                  <em>on duty</em>
                </div>
                <div className="pv-stat pv-stat--accent">
                  <span>Top service</span>
                  <strong>Hair spa</strong>
                  <em>₹899</em>
                </div>
              </div>
              <div className="pv-student-list">
                {salonBookings.map((booking) => (
                  <div className="pv-student" key={booking.tag}>
                    <span className="pv-avatar pv-avatar--sky">{booking.tag}</span>
                    <span className="pv-student-name">{booking.plan}</span>
                    <span className="pv-mini pv-salon-meta">{booking.meta}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="pv-float-badge pv-float-badge--sky">✦ Bookings · Staff · Inventory · GST bills</div>
      </div>
    );
  }

  if (project.visual === 'robot') {
    return (
      <div className="pv pv-robot" aria-hidden="true">
        <div className="pv-browser">
          <div className="pv-browser-bar">
            <span className="window-dots">
              <span />
              <span />
              <span />
            </span>
            <span className="pv-url">arduino · serial monitor</span>
          </div>
          <div className="pv-dash-body">
            <aside className="pv-side">
              <span className="pv-mark pv-mark--mint">HF</span>
              <span className="pv-side-item pv-side-item--active">▦</span>
              <span className="pv-side-item">◉</span>
              <span className="pv-side-item">▤</span>
            </aside>
            <div className="pv-dash-main">
              <div className="pv-dash-head">
                <div>
                  <span className="pv-kicker">Human following robot</span>
                  <strong>Target in range</strong>
                </div>
                <span className="pv-pill pv-pill--mint">FOLLOW</span>
              </div>
              <div className="pv-stat-row">
                <div className="pv-stat">
                  <span>Distance</span>
                  <strong>24 cm</strong>
                  <em>in band</em>
                </div>
                <div className="pv-stat">
                  <span>Motors</span>
                  <strong>75%</strong>
                  <em>PWM</em>
                </div>
                <div className="pv-stat pv-stat--accent">
                  <span>Heading</span>
                  <strong>Straight</strong>
                  <em>both IR clear</em>
                </div>
              </div>
              <div className="pv-student-list">
                {robotSensors.map((sensor) => (
                  <div className="pv-student" key={sensor.tag}>
                    <span className="pv-avatar pv-avatar--mint">{sensor.tag}</span>
                    <span className="pv-student-name">{sensor.plan}</span>
                    <span className="pv-mini pv-robot-meta">{sensor.meta}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="pv-float-badge pv-float-badge--mint">✦ Arduino · HC-SR04 · IR sensors</div>
      </div>
    );
  }

  if (project.visual === 'pizza') {
    return (
      <div className="pv pv-pizza" aria-hidden="true">
        <div className="pv-browser">
          <div className="pv-browser-bar">
            <span className="window-dots">
              <span />
              <span />
              <span />
            </span>
            <span className="pv-url">pizzacraft-tau.vercel.app/build-pizza</span>
          </div>
          <div className="pv-dash-body">
            <aside className="pv-side">
              <span className="pv-mark pv-mark--coral">PC</span>
              <span className="pv-side-item pv-side-item--active">▦</span>
              <span className="pv-side-item">◉</span>
              <span className="pv-side-item">▤</span>
            </aside>
            <div className="pv-dash-main">
              <div className="pv-dash-head">
                <div>
                  <span className="pv-kicker">Custom pizza builder</span>
                  <strong>Farmhouse · Medium</strong>
                </div>
                <span className="pv-pill pv-pill--coral">₹389</span>
              </div>
              <div className="pv-stat-row">
                <div className="pv-stat">
                  <span>Size</span>
                  <strong>12"</strong>
                  <em>medium</em>
                </div>
                <div className="pv-stat">
                  <span>Crust</span>
                  <strong>Thin</strong>
                  <em>base</em>
                </div>
                <div className="pv-stat pv-stat--accent">
                  <span>Toppings</span>
                  <strong>5</strong>
                  <em>stacked</em>
                </div>
              </div>
              <div className="pv-student-list">
                {pizzaLayers.map((layer) => (
                  <div className="pv-student" key={layer.tag}>
                    <span className="pv-avatar pv-avatar--coral">{layer.tag}</span>
                    <span className="pv-student-name">{layer.plan}</span>
                    <span className="pv-mini pv-pizza-meta">{layer.meta}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="pv-float-badge pv-float-badge--coral">✦ Live preview · Razorpay checkout</div>
      </div>
    );
  }

  return (
    <div className="pv pv-travel" aria-hidden="true">
      <div className="pv-browser">
        <div className="pv-browser-bar">
          <span className="window-dots">
            <span />
            <span />
            <span />
          </span>
          <span className="pv-url">trippilot-ai.app/trips/goa</span>
        </div>
        <div className="pv-dash-body">
          <aside className="pv-side">
            <span className="pv-mark pv-mark--amber">TP</span>
            <span className="pv-side-item pv-side-item--active">✦</span>
            <span className="pv-side-item">⌖</span>
            <span className="pv-side-item">☼</span>
          </aside>
          <div className="pv-dash-main">
            <div className="pv-dash-head">
              <div>
                <span className="pv-kicker">Trip workspace · 4 days</span>
                <strong>Goa with friends</strong>
              </div>
              <span className="pv-pill pv-pill--amber">₹24.8k est.</span>
            </div>
            <div className="pv-stat-row">
              <div className="pv-stat">
                <span>Days</span>
                <strong>4</strong>
                <em>planned</em>
              </div>
              <div className="pv-stat">
                <span>Route</span>
                <strong>132 km</strong>
                <em>7 modes</em>
              </div>
              <div className="pv-stat pv-stat--accent">
                <span>Weather</span>
                <strong>31°C</strong>
                <em>clear sky</em>
              </div>
            </div>
            <div className="pv-student-list">
              {tripDays.map((day) => (
                <div className="pv-student" key={day.tag}>
                  <span className="pv-avatar pv-avatar--amber">{day.tag}</span>
                  <span className="pv-student-name">{day.plan}</span>
                  <span className="pv-mini pv-travel-meta">{day.meta}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="pv-float-badge pv-float-badge--amber">✦ AI copilot · plan in one prompt</div>
    </div>
  );
}
