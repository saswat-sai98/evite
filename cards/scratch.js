window.CARDS = window.CARDS || {};

window.CARDS.scratch = `
<div class="card-frame scratch-frame">
  <img src="assets/images/scratch.jpg" alt="" class="card-art" />

  <canvas class="confetti-canvas" id="confetti-canvas"></canvas>

  <div class="card-content scratch-layout">
    <h2 class="scratch-names reveal">Saswat &amp; Sharmistha</h2>

    <div class="heart-scratch-box reveal">
      <div class="heart-reveal-date">
        <span class="reveal-sub">Save the Date</span>
        <strong class="reveal-main">January 28,<br>2027</strong>
      </div>
      <canvas id="scratch-canvas" width="240" height="220"></canvas>
      <div class="heart-shine" id="heart-shine" aria-hidden="true"></div>
    </div>

    <p class="scratch-hint reveal" id="scratch-hint">Scratch to reveal</p>
  </div>
</div>
`;