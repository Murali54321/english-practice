# English Practice Website for Murali Krishna  
## Overview  
This is a personal English practice website for Murali Krishna, a junior DevOps engineer working in the U.S. It is a static, browser‑based platform built with HTML, CSS, and JavaScript and hosted for free via GitHub Pages ([docs.github.com](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages)). The goal is to practice speaking, typing, and reading English daily using your own routine and interests. Content is generated locally in the browser and stored in your browser’s localStorage so progress persists between sessions.  
## Features  
- **Speaking Practice** – record yourself reading short sentences or describing your day. The site uses the MediaStream Recording API, which allows modern browsers to capture audio and video streams ([developer.mozilla.org](https://developer.mozilla.org/en-US/docs/Web/API/MediaStream_Recording_API/Using_the_MediaStream_Recording_API)).  
- **Typing Practice** – prompts drawn from your daily routine encourage you to type sentences about your morning routine, meditation, work, books, or evening walk. Submitting a typed sentence counts as a typing session.  
- **Reading Mode** – motivational or DevOps‑related passages are displayed. Click the passage after reading it aloud to mark the reading session as complete.  
- **Daily Advanced Words** – each day a set of three advanced English words appears with definitions and example sentences. These rotate daily.  
- **Progress Tracking** – the site keeps track of your daily streak (how many consecutive days you’ve practiced) and total session counts for speaking, typing, and reading. A simple progress bar fills as you complete more sessions.  
- **Daily Motivational Quote** – a different motivational quote is shown each day.  
- **Responsive Design** – the layout uses calm colors and scales for desktop and mobile devices.  
- **Privacy & Offline** – everything runs locally. Your audio recordings and progress stay in your browser. The site can be saved as a bookmark or installed as a PWA for offline access.  
## Using the Site  
1. **Open the Site** – Visit the GitHub Pages link: `https://<your-username>.github.io/english-practice/` in your browser. Replace `<your-username>` with your GitHub username.  
2. **Daily Content** – On load the page shows a motivational quote, three advanced words, a reading passage, and a typing prompt. These rotate automatically based on the date.  
3. **Typing Practice** – Type a sentence in the provided text box and click **Submit**. If the box is empty a reminder will appear. Submitting increases your typing session count and contributes to your streak.  
4. **Reading Practice** – Read the displayed passage aloud. When you finish, click on the passage. This logs a reading session once per day.  
5. **Speaking Practice** – Click **Record** to start recording. Allow your browser to access the microphone. Speak a sentence or passage. Click **Stop** to finish. Your recording will appear below with a play button so you can listen and self‑evaluate.  
6. **View Progress** – The progress section shows your current streak (consecutive days of practice), total sessions completed, and a progress bar. The streak resets if you skip a day.  
7. **Repeat Daily** – Use the site every day to build consistency. The content changes daily and your streak grows as long as you practice at least one type of session per day.  
## How It Works  
- **Static Hosting on GitHub Pages** – The site is a static HTML/CSS/JS bundle served directly from this repository. GitHub Pages is free for public repositories and automatically builds the site from the `main` branch ([docs.github.com](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages)).  
- **MediaStream Recording API** – Audio recording relies on the browser’s MediaRecorder API ([developer.mozilla.org](https://developer.mozilla.org/en-US/docs/Web/API/MediaStream_Recording_API/Using_the_MediaStream_Recording_API)). This API captures audio streams using `navigator.mediaDevices.getUserMedia()` and encodes them into a playable audio file on the fly.  
- **LocalStorage** – Your streak and session counts are stored in `localStorage`. This means progress persists in the same browser but does not sync across devices.  
- **Daily Rotation** – The script uses the current date to select items from arrays of quotes, advanced words, reading passages, and prompts. You can extend these arrays by editing `script.js`.  
## Deploying / Customizing  
To replicate or customize this site:  
1. **Fork the Repository** – Click **Fork** on GitHub to copy the repository to your account.  
2. **Edit Content** – Open `script.js` and update the arrays for `quotes`, `advancedWords`, `readings`, or `typingPrompts` to personalize your daily content.  
3. **Enable GitHub Pages** – In your repository, go to **Settings → Pages** and select the `main` branch as the source. Save the settings. GitHub will build and deploy the site at `https://<your-username>.github.io/english-practice/`.  
4. **Open the URL** – After a minute or so, navigate to the URL to use your customized practice site.  
5. **Privacy** – Because everything runs client‑side, there is no need to configure servers. Ensure you have allowed microphone access for audio recording.  
## Credits and License  
This project relies on open web standards and GitHub’s free hosting. You are free to modify and use it for personal practice. The DevOps passages and quotes are generic and provided for educational purposes. Enjoy your daily English practice and continuous improvement! 
