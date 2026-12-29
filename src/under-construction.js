if (globalThis.ODELIA_CONFIG?.siteMode === 'under-construction') {
  document.title = 'Odelia Piano House | Coming Soon';

  document.body.innerHTML = `
    <main style="
      min-height:100vh;
      display:grid;
      place-items:center;
      align-content:center;
      padding:40px 24px;
      text-align:center;
      background:#F8F3EA;
      color:#2E2724;
      font-family:Arial,sans-serif;
    ">
      <div>
        <div style="
          color:#B48A4E;
          font:72px Georgia,serif;
          margin-bottom:20px;
        ">♪</div>

        <p style="
          color:#7A4B36;
          font-size:12px;
          font-weight:bold;
          letter-spacing:4px;
          text-transform:uppercase;
        ">Odelia Piano House</p>

        <h1 style="
          max-width:760px;
          color:#7A4B36;
          font:600 clamp(42px,7vw,86px)/1.05 Georgia,serif;
          margin:24px auto;
        ">
          A beautiful new<br>
          <em>chapter is being tuned.</em>
        </h1>

        <p style="
          max-width:520px;
          margin:auto;
          font-size:18px;
          line-height:1.6;
        ">
          We are preparing a thoughtful piano-learning experience for students and families.
          Please check back soon.
        </p>

        <p style="
          color:#7A4B36;
          font:italic 20px Georgia,serif;
          margin-top:28px;
        ">
          With patience, craft and joy.
        </p>
      </div>
    </main>
  `;
}