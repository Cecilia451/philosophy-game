// --- CONFIGURATION ---
const lessonsContainer = document.getElementById("lessons");
const TOTAL_LESSONS = 12;

// List of names for all 12 lessons
const lessonNames = [
  "The 5 Branches", "Socrates", "Plato", "Aristotle", 
  "Stoicism", "Buddhism", "Orthodox Christianity", "Scientific Method", 
  "Rationalism", "Nietzsche", "Existentialism", "Ethics Today"
];

// --- PROGRESS LOGIC ---
// 1. Check which lesson the player has reached (defaults to 1)
let unlockedLesson = parseInt(localStorage.getItem("unlockedLesson")) || 1;

// --- GENERATE MAP ---
for (let i = 1; i <= TOTAL_LESSONS; i++) {
  const div = document.createElement("div");
  div.classList.add("lesson-circle");
  
  // 2. Lock System: If lesson index is higher than progress, apply 'locked' status
  const isLocked = i > unlockedLesson;
  if (isLocked) {
    div.classList.add("locked");
    // Extra visual cues for locked state
    div.style.opacity = "0.6";
    div.style.filter = "grayscale(1)";
    div.style.cursor = "not-allowed";
  }

  // 3. Create the 5 tiny progress dots (representing the 5 topics per lesson)
  let lightsHtml = '<div class="map-dots-row" style="display: flex; gap: 4px; justify-content: center; margin-top: 8px;">';
  for (let l = 1; l <= 5; l++) {
      // Check if this specific topic light was saved as "on"
      const isOn = localStorage.getItem(`lesson${i}_light${l}`) === "on";
      const dotColor = isOn 
        ? 'background-color: #ffeb3b; box-shadow: 0 0 8px #ffeb3b;' 
        : 'background-color: #444;';
      
      lightsHtml += `<div class="map-dot" style="width: 7px; height: 7px; border-radius: 50%; ${dotColor} transition: 0.3s;"></div>`;
  }
  lightsHtml += '</div>';

  // 4. Set the Inner HTML (Lesson Number + Name + Dots)
  div.innerHTML = `
    <div style="font-size: 0.7rem; opacity: 0.8; letter-spacing: 1px;">LESSON ${i}</div>
    <div style="font-weight: bold; font-size: 1rem; margin: 4px 0; line-height: 1.1;">${lessonNames[i-1]}</div>
    ${lightsHtml}
  `;

  // 5. Navigation Logic
  div.onclick = () => {
    // Re-verify progress from localStorage at the exact moment of click
    const currentProgress = parseInt(localStorage.getItem("unlockedLesson")) || 1;
    
    if (i <= currentProgress) {
      // Navigate to the correct file (lesson-01.html, lesson-02.html, etc.)
      const fileName = i < 10 ? `lesson-0${i}.html` : `lesson-${i}.html`;
      window.location.href = fileName;
    } else {
      // Feedback for locked lessons
      alert(`🔒 Lesson "${lessonNames[i-1]}" is locked! \nFinish all 5 topics in Lesson ${i-1} to unlock it.`);
    }
  };

  lessonsContainer.appendChild(div);
}

// --- RESET UTILITY (Optional) ---
// You can call this from the browser console to clear all progress: resetGame()
function resetGame() {
    if(confirm("Are you sure you want to delete all progress and start over?")) {
        localStorage.clear();
        location.reload();
    }
}