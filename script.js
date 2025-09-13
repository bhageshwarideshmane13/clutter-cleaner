// Simplify and clean text function
function simplifyText() {
  let input = document.getElementById("inputText").value;

  // 1. Remove filler words and common verbal clutter
  const fillerWords = /\b(uh+m*|ah+|um+|hmm+|erm+|like|you know|i mean|well|so+|just|really|basically|actually|literally|kinda|sorta)\b/gi;
  input = input.replace(fillerWords, '');

  // 2. Remove repeated short words (e.g., "I I I think")
  input = input.replace(/\b(\w{1,3})(?:\s+\1\b)+/gi, '$1');

  // 3. Replace stretched characters (e.g., "soooo" => "so")
  input = input.replace(/(\w)\1{2,}/gi, '$1');

  // 4. Normalize spaces and fix punctuation spacing
  input = input.replace(/\s+/g, ' ').trim();
  input = input.replace(/\s([.,!?])/g, '$1');

  // 5. Capitalize first letter
  if (input.length > 0) {
    input = input.charAt(0).toUpperCase() + input.slice(1);
  }

  document.getElementById("outputText").value = input;
}

// Start microphone speech recognition
function startListening() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    alert("Speech recognition not supported in this browser. Please use Chrome.");
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = 'en-US';
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  recognition.start();

  recognition.onstart = () => console.log("🎤 Listening...");

  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    document.getElementById("inputText").value = transcript;
  };

  recognition.onerror = (event) => {
    alert("Speech recognition error: " + event.error);
    console.error(event.error);
  };

  recognition.onspeechend = () => recognition.stop();
}
