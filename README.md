
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>What's on my plate?</title>

  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      background: #f3eee5;
      color: #292522;
      font-family: Arial, sans-serif;
      padding: 50px 20px;
    }

    .container {
      max-width: 850px;
      margin: auto;
    }

    .top-label {
      font-size: 12px;
      letter-spacing: 3px;
      text-transform: uppercase;
      color: #873d49;
      margin-bottom: 25px;
    }

    h1 {
      font-family: Georgia, serif;
      font-size: clamp(42px, 8vw, 76px);
      font-weight: normal;
      line-height: 1;
      margin-bottom: 18px;
    }

    .subtitle {
      font-family: Georgia, serif;
      font-style: italic;
      font-size: 20px;
      color: #873d49;
      margin-bottom: 35px;
    }

    .intro {
      font-size: 16px;
      line-height: 1.8;
      max-width: 650px;
      margin-bottom: 45px;
    }

    .section {
      border-top: 1px solid #b8ada1;
      padding: 30px 0;
    }

    h2 {
      font-family: Georgia, serif;
      font-size: 28px;
      font-weight: normal;
      margin-bottom: 20px;
    }

    .plates {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
      gap: 14px;
    }

    .plate {
      border: 1px solid #292522;
      border-radius: 50%;
      aspect-ratio: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 15px;
      transition: 0.3s ease;
    }

    .plate:hover {
      background: #873d49;
      color: #f3eee5;
      transform: rotate(-5deg) scale(1.04);
    }

    .plate strong {
      font-family: Georgia, serif;
      font-size: 18px;
      font-weight: normal;
    }

    .plate span {
      font-size: 11px;
      margin-top: 8px;
    }

    .ingredients {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }

    .tag {
      border: 1px solid #b8ada1;
      border-radius: 30px;
      padding: 9px 16px;
      font-size: 13px;
    }

    .note {
      background: #e6dce9;
      padding: 25px;
      border-radius: 4px;
      line-height: 1.8;
    }

    .footer {
      border-top: 1px solid #b8ada1;
      margin-top: 30px;
      padding-top: 25px;
      font-family: Georgia, serif;
      font-style: italic;
      font-size: 18px;
      text-align: center;
    }

    a {
      color: #873d49;
      text-decoration: none;
    }

    a:hover {
      text-decoration: underline;
    }

    @media (max-width: 500px) {
      body {
        padding: 35px 18px;
      }

      .plates {
        grid-template-columns: repeat(2, 1fr);
      }
    }
  </style>
</head>

<body>
  <main class="container">

    <p class="top-label">A personal portfolio · Est. 2026</p>

    <h1>what's on<br>my plate?</h1>

    <p class="subtitle">
      Warning: may contain excessive curiosity and unnecessary attention to detail.
    </p>

    <p class="intro">
      So... I made a portfolio. But instead of doing the usual
      "Hi, I'm X and welcome to my website" thing, I decided to
      put everything on a table. Five plates, one slightly
      overworked brain, and a whole lot of ideas.
    </p>

    <section class="section">
      <h2>What's being served?</h2>

      <div class="plates">
        <div class="plate">
          <strong>The Mind</strong>
          <span>Plot twist: it's about me.</span>
        </div>

        <div class="plate">
          <strong>The Mix</strong>
          <span>Things I know, learn and Google.</span>
        </div>

        <div class="plate">
          <strong>The Making</strong>
          <span>Projects that survived debugging.</span>
        </div>

        <div class="plate">
          <strong>The Method</strong>
          <span>Some method to the madness.</span>
        </div>

        <div class="plate">
          <strong>The Meet</strong>
          <span>Your cue to say hello.</span>
        </div>
      </div>
    </section>

    <section class="section">
      <h2>The secret sauce</h2>

      <p class="intro">
        A little HTML, CSS, JavaScript, and too many tiny adjustments.
      </p>

      <div class="ingredients">
        <span class="tag">Circular navigation</span>
        <span class="tag">Scroll animations</span>
        <span class="tag">Multiple themes</span>
        <span class="tag">Responsive design</span>
        <span class="tag">Pixel perfection obsession</span>
      </div>
    </section>

    <section class="section">
      <h2>Who's cooking?</h2>

      <p class="intro">
        <strong>Nidhi Nikam.</strong><br>
        Computer Engineering student. Professional overthinker
        of design details. Curious about data, technology,
        databases and pretty much anything worth figuring out.
      </p>
    </section>

    <section class="section">
      <div class="note">
        <h2>A friendly reminder</h2>
        This is a work in progress. Much like me.
        <br>
        Things will change. Ideas will evolve. Bugs will happen.
        We'll pretend they were intentional until fixed.
      </div>
    </section>

    <footer class="footer">
      Five plates. Zero boring introductions.
      <br><br>
      <a href="mailto:your-email@example.com">Come say hello →</a>
      <br><br>
      <small>Made by Nidhi Nikam · 2026</small>
    </footer>

  </main>
</body>
</html>
