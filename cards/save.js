window.CARDS = window.CARDS || {};

window.CARDS.save = `
<div class="card-frame">
  <img src="assets/images/save_the_date.png" alt="" class="card-art" loading="lazy" />

  <div class="card-content save-layout">
    <span class="event-tag save-tag reveal">We’re Getting Married</span>
    <h2 class="event-title save-title reveal">Save the Date</h2>
    <div class="gold-divider save-divider reveal"></div>
    <p class="save-sub reveal">27 – 29 January 2027<br>Muniguda &amp; M.Rampur</p>

    <div class="calendar-actions reveal">
      <div class="cal-picker">
        <button id="cal-toggle-btn" class="cal-btn save-primary" type="button" aria-expanded="false">
          📅 Add to Calendar ▾
        </button>
        <div id="cal-options" class="cal-options">
          <a id="gcal-btn" class="cal-opt-item" target="_blank" rel="noopener">Google Calendar</a>
          <button id="ics-btn" class="cal-opt-item" type="button">Apple / Outlook (.ics)</button>
        </div>
      </div>

      <button id="rsvp-open-btn" class="cal-btn save-secondary" type="button">
        ✉️ RSVP Now
      </button>
    </div>
  </div>

  <!-- RSVP Modal Overlay -->
  <div id="rsvp-modal" class="rsvp-modal" aria-hidden="true">
    <div class="rsvp-box">
      <button id="rsvp-close-btn" class="rsvp-close" type="button" aria-label="Close">✕</button>
      <h3 class="rsvp-heading">RSVP</h3>
      <p class="rsvp-sub">Let us know which events you’ll join!</p>

      <form id="rsvp-form" class="rsvp-form">
        <input type="text" id="rsvp-name" name="name" placeholder="Your Full Name" required />
        <input type="tel" id="rsvp-phone" name="phone" placeholder="Phone Number (10 digits)" pattern="[0-9+\\-\\s]{10,15}" required />

        <div class="rsvp-events-group">
          <div class="rsvp-events-header">
            <span>Select Events</span>
            <label class="select-all-label">
              <input type="checkbox" id="rsvp-select-all" />
              <span>Select All</span>
            </label>
          </div>

          <div class="rsvp-checklist">
            <label class="event-check">
              <input type="checkbox" name="events" value="MangalKrutya" />
              <span>MangalKrutya</span>
            </label>
            <label class="event-check">
              <input type="checkbox" name="events" value="Haldi - Mehendi" />
              <span>Haldi - Mehendi</span>
            </label>
            <label class="event-check">
              <input type="checkbox" name="events" value="Baraat" />
              <span>Baraat</span>
            </label>
            <label class="event-check">
              <input type="checkbox" name="events" value="Shaadi" />
              <span>Shaadi</span>
            </label>
            <label class="event-check">
              <input type="checkbox" name="events" value="Reception" />
              <span>Reception</span>
            </label>
          </div>
        </div>

        <button type="submit" id="rsvp-submit-btn" class="cal-btn save-primary">Confirm Attendance</button>
        <p id="rsvp-status" class="rsvp-status"></p>
      </form>
    </div>
  </div>
</div>
`;
