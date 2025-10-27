/* Script for English Practice site */

document.addEventListener('DOMContentLoaded', () => {
  loadDailyContent();
  updateUI();
  setupTyping();
  setupSpeaking();
  setupReading();
});

// quotes array
const quotes = [
  "The only way to do great work is to love what you do. – Steve Jobs",
  "DevOps is a journey of continuous improvement, not a destination.",
  "Every day is an opportunity to learn and grow.",
  "Small daily improvements over time lead to stunning results.",
  "Resilience is built through consistent practice and reflection."
];

// advancedWords: array of arrays of objects with word, definition, example
const advancedWords = [
  [
    { word: "meticulous", definition: "showing great attention to detail; very careful and precise", example: "He kept meticulous records of every expense." },
    { word: "ubiquitous", definition: "present, appearing, or found everywhere", example: "Smartphones have become ubiquitous in modern life." },
    { word: "resilience", definition: "the capacity to recover quickly from difficulties; toughness", example: "Her resilience helped her overcome obstacles." }
  ],
  [
    { word: "perseverance", definition: "persistence in doing something despite difficulty or delay in achieving success", example: "Perseverance is key to mastering a new language." },
    { word: "ephemeral", definition: "lasting for a very short time", example: "Morning dew is an example of something that is fleeting and ephemeral." },
    { word: "conundrum", definition: "a confusing and difficult problem or question", example: "They faced a conundrum about how to increase productivity." }
  ],
  [
    { word: "diligent", definition: "having or showing care and conscientiousness in one's work or duties", example: "He was diligent in completing his tasks ahead of schedule." },
    { word: "cognizant", definition: "having knowledge or being aware of", example: "Be cognizant of the impact your words have on others." },
    { word: "alacrity", definition: "brisk and cheerful readiness", example: "She accepted the invitation with alacrity." }
  ],
  [
    { word: "ameliorate", definition: "to make something better or improve", example: "He tried to ameliorate the working conditions for his team." },
    { word: "transient", definition: "lasting only for a short time", example: "Their argument was transient and quickly forgotten." },
    { word: "tenacity", definition: "the quality or fact of being very determined; determination", example: "Tenacity is essential for solving complex problems." }
  ],
  [
    { word: "ubiquitous", definition: "present, appearing, or found everywhere", example: "Cloud computing has become ubiquitous across industries." },
    { word: "synergy", definition: "the interaction of elements that when combined produce a total effect greater than the sum of the individual elements", example: "DevOps aims to create synergy between development and operations teams." },
    { word: "catalyst", definition: "a person or thing that precipitates an event", example: "The new tool was a catalyst for faster deployments." }
  ]
];

// reading passages: mixture of motivational and DevOps-oriented texts
const readings = [
  "Embrace the philosophy of continuous improvement. In DevOps, every deploy is an experiment that brings you closer to perfection.",
  "Today's practice is tomorrow's performance. When you invest in yourself every day, excellence becomes a habit.",
  "The law of nature teaches us that growth is a gradual process. Be patient with your learning journey and stay committed.",
  "Evolve your brain by challenging yourself with new skills, concepts, and languages. Practice is the foundation of mastery.",
  "DevOps is about collaboration, communication, and automation. Reflect on how you foster these principles in your daily work."
];

// typing prompts, derived from your routine and interests
const typingPrompts = [
  "Describe your morning routine from waking up at 6:30 AM to starting work at 8 AM.",
  "Write about a key takeaway from a philosophy book you recently read.",
  "Explain a DevOps concept you encountered at work today.",
  "Reflect on your meditation session using Sadhguru’s Miracle App and how it made you feel.",
  "Talk about your evening walk and how it helps you unwind after work."
];

function loadDailyContent() {
  const date = new Date();
  const index = date.getDate() % quotes.length;
  // load quote
  document.getElementById('quote').textContent = quotes[index];
  // load words (rotate through sets)
  const wordsSet = advancedWords[date.getDate() % advancedWords.length];
  const wordListElem = document.getElementById('word-list');
  wordListElem.innerHTML = '';
  wordsSet.forEach(item => {
    const li = document.createElement('li');
    li.textContent = `${item.word}: ${item.definition}. Example: ${item.example}`;
    wordListElem.appendChild(li);
  });
  // load reading text
  document.getElementById('reading-text').textContent = readings[date.getDate() % readings.length];
  // load typing prompt
  document.getElementById('typing-prompt').textContent = typingPrompts[date.getDate() % typingPrompts.length];
}

function setupTyping() {
  const submitBtn = document.getElementById('typing-submit');
  submitBtn.addEventListener('click', () => {
    const input = document.getElementById('typing-input').value.trim();
    if (input.length > 0) {
      incrementSession('typingSessions');
      document.getElementById('typing-input').value = '';
      alert('Typing practice submitted! Keep going.');
    } else {
      alert('Please type something before submitting.');
    }
  });
}

function setupReading() {
  const readingElem = document.getElementById('reading-text');
  readingElem.addEventListener('click', () => {
    // Only increment once per day
    const lastReadingDate = localStorage.getItem('lastReadingDate');
    const today = new Date().toDateString();
    if (lastReadingDate !== today) {
      incrementSession('readingSessions');
      localStorage.setItem('lastReadingDate', today);
      alert('Great job on reading! Keep practicing.');
    }
  });
}

// speaking practice
let mediaRecorder;
let audioChunks = [];

function setupSpeaking() {
  const recordBtn = document.getElementById('record-btn');
  const stopBtn = document.getElementById('stop-btn');
  const recordingsList = document.getElementById('recordings-list');

  recordBtn.addEventListener('click', async () => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      alert('Your browser does not support audio recording.');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorder = new MediaRecorder(stream);
      audioChunks = [];
      mediaRecorder.ondataavailable = e => {
        if (e.data.size > 0) {
          audioChunks.push(e.data);
        }
      };
      mediaRecorder.onstop = () => {
        const blob = new Blob(audioChunks, { type: 'audio/webm' });
        const url = URL.createObjectURL(blob);
        const audio = document.createElement('audio');
        audio.controls = true;
        audio.src = url;
        recordingsList.appendChild(audio);
        incrementSession('speakingSessions');
      };
      mediaRecorder.start();
      recordBtn.disabled = true;
      stopBtn.disabled = false;
    } catch (err) {
      alert('Could not start recording: ' + err);
    }
  });

  stopBtn.addEventListener('click', () => {
    if (mediaRecorder && mediaRecorder.state !== 'inactive') {
      mediaRecorder.stop();
    }
    recordBtn.disabled = false;
    stopBtn.disabled = true;
  });
}

// update UI for progress
function updateUI() {
  const streak = parseInt(localStorage.getItem('streak')) || 0;
  const speakingSessions = parseInt(localStorage.getItem('speakingSessions')) || 0;
  const typingSessions = parseInt(localStorage.getItem('typingSessions')) || 0;
  const readingSessions = parseInt(localStorage.getItem('readingSessions')) || 0;
  const sessions = speakingSessions + typingSessions + readingSessions;

  document.getElementById('streak-count').textContent = streak;
  document.getElementById('session-count').textContent = sessions;

  const progressWidth = Math.min(100, sessions * 10);
  document.getElementById('progress-bar').style.width = progressWidth + '%';
}

// increment session and update streak
function incrementSession(type) {
  let count = parseInt(localStorage.getItem(type)) || 0;
  count += 1;
  localStorage.setItem(type, count);
  updateStreak();
  updateUI();
}

// update streak based on last practice date
function updateStreak() {
  const today = new Date().toDateString();
  const lastDate = localStorage.getItem('lastPracticeDate');
  let streak = parseInt(localStorage.getItem('streak')) || 0;
  if (!lastDate) {
    streak = 1;
  } else {
    if (today === lastDate) {
      // same day: streak unchanged
    } else {
      const last = new Date(lastDate);
      const diff = new Date(today) - last;
      if (diff <= 86400000 && diff > 0) {
        // previous day
        streak += 1;
      } else {
        streak = 1;
      }
    }
  }
  localStorage.setItem('streak', streak);
  localStorage.setItem('lastPracticeDate', today);
}
