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
      <!-- Single Calendar Button with Dropdown for Google & Apple -->
      <div class="cal-picker">
        <button id="cal-toggle-btn" class="cal-btn save-primary" type="button" aria-expanded="false">
          📅 Add to Calendar ▾
        </button>
        <div id="cal-options" class="cal-options">
          <a id="gcal-btn" class="cal-opt-item" target="_blank" rel="noopener">Google Calendar</a>
          <button id="ics-btn" class="cal-opt-item" type="button">Apple / Outlook (.ics)</button>
        </div>
      </div>

      <!-- RSVP Button -->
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
      <p class="rsvp-sub">Let us know you’ll be celebrating with us!</p>

      <form id="rsvp-form" class="rsvp-form">
        <input type="text" id="rsvp-name" name="name" placeholder="Your Full Name" required />
        <input type="tel" id="rsvp-phone" name="phone" placeholder="Phone Number (10 digits)" pattern="[0-9+\\-\\s]{10,15}" required />
        <button type="submit" id="rsvp-submit-btn" class="cal-btn save-primary">Confirm Attendance</button>
        <p id="rsvp-status" class="rsvp-status"></p>
      </form>
    </div>
  </div>
</div>
`;