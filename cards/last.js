window.CARDS = window.CARDS || {};

window.CARDS.last = `
<div class="card-frame last-frame">
  <img src="assets/images/last_1.png" alt="" class="card-art swan-art" loading="lazy" />

  <!-- Subtle Right-Edge Travel & Contact Trigger -->
  <div class="travel-drawer-wrap" id="travel-drawer-wrap">
    <button id="travel-trigger" class="travel-tab-btn" type="button" aria-label="Travel and Contact Info">
      🧭 Travel &amp; Info
    </button>

    <!-- Translucent Glass Panel (Expands on Hover / Tap) -->
    <div class="travel-glass-panel" id="travel-glass-panel">
      <div class="travel-panel-header">
        <span>Travel &amp; Contact</span>
        <button id="travel-close" class="travel-close-btn" type="button" aria-label="Close">✕</button>
      </div>

      <div class="travel-panel-body">
        <a href="assets/images/how_to_reach.png" target="_blank" rel="noopener" title="Tap to view full map">
          <img src="assets/images/how_to_reach.png" alt="How to reach Muniguda and M. Rampur" class="travel-map-img" loading="lazy" />
        </a>
        <p class="map-zoom-hint">Tap map to view full size</p>

        <div class="contact-card">
          <p class="contact-title">Need help with travel?</p>
          <p class="contact-name">Sai Saswat Sahu</p>
          <a href="tel:+918249230180" class="contact-link">📞 +91 82492 30180</a>
          <a href="mailto:saswat.sai14@gmail.com" class="contact-link">✉️ saswat.sai14@gmail.com</a>
        </div>
      </div>
    </div>
  </div>

  <!-- Top Sign-Off Text & Bottom Replay Button -->
  <div class="card-content last-layout">
    <div class="last-signoff reveal">
      <p class="signoff-line">With Love and Gratitude,</p>
      <h2 class="signoff-names">Sai Saswat &amp; Sharmistha</h2>
    </div>

    <div class="last-footer reveal">
      <button id="back-to-top" class="top-btn" type="button">↑ Replay Invitation</button>
    </div>
  </div>
</div>
`;
