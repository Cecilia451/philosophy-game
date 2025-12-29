function setLuceEmotion(emotion) {
    const luce = document.getElementById("luce");
    if (!luce) return;
    // Adjusted for your filenames
    luce.src = `assets/luce/luce-${emotion}.png`;
}

// Test: cycle through emotions after 1 second each
setTimeout(() => setLuceEmotion("happy"), 1000);
setTimeout(() => setLuceEmotion("thinking"), 2000);
setTimeout(() => setLuceEmotion("encourage"), 3000);
setTimeout(() => setLuceEmotion("celebrate"), 4000);
setTimeout(() => setLuceEmotion("neutral"), 5000);
