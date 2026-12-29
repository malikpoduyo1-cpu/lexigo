// Helper untuk Web Speech API (Browser Native SpeechSynthesis)
// Bebas biaya API eksternal dan bekerja secara instan di semua browser modern

export function speakEnglishWord(word: string): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    console.warn('SpeechSynthesis API tidak didukung di browser ini.');
    return;
  }

  // Hentikan suara yang sedang berbunyi sebelumnya
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = 'en-US';
  utterance.rate = 0.9; // Kecepatan sedikit lebih ramah untuk pembelajar
  utterance.pitch = 1.0;

  // Coba cari suara aksen Bahasa Inggris terbaik
  const voices = window.speechSynthesis.getVoices();
  const englishVoice = voices.find(
    (voice) => (voice.lang === 'en-US' || voice.lang === 'en-GB') && voice.name.includes('Natural')
  ) || voices.find((voice) => voice.lang.startsWith('en'));

  if (englishVoice) {
    utterance.voice = englishVoice;
  }

  window.speechSynthesis.speak(utterance);
}
