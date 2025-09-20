import React, { useState } from "react";

export default function VoiceInput({ onResult }) {
  const [listening, setListening] = useState(false);

  const handleVoice = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("SpeechRecognition not supported in this browser.");
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = "en-IN";
    recognition.interimResults = false;
    recognition.onstart = () => setListening(true);
    recognition.onend = () => setListening(false);
    recognition.onerror = () => setListening(false);
    recognition.onresult = (e) => {
      const text = e.results[0][0].transcript;
      onResult(text);
    };
    recognition.start();
  };

  return (
    <button onClick={handleVoice} className={`px-3 py-2 rounded ${listening ? "bg-red-500" : "bg-indigo-600 text-white"}`}>
      {listening ? "Listening..." : "Voice"}
    </button>
  );
}
