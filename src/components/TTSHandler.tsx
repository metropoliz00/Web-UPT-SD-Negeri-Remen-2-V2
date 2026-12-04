import { useEffect } from 'react';
import { useCMS } from '../context/CMSContext';

const DIGIT_WORDS_ID: Record<string, string> = {
  '0': 'nol',
  '1': 'satu',
  '2': 'dua',
  '3': 'tiga',
  '4': 'empat',
  '5': 'lima',
  '6': 'enam',
  '7': 'tujuh',
  '8': 'delapan',
  '9': 'sembilan',
};

function formatTextForSpeech(rawText: string): string {
  return rawText
    .replace(/NPSN\s*:?\s*([0-9][0-9\s-]*)/gi, (_, digits: string) => {
      const spokenDigits = digits
        .replace(/\D/g, '')
        .split('')
        .map((digit) => DIGIT_WORDS_ID[digit] || digit)
        .join(', ');
      return spokenDigits ? ` NPSN, ${spokenDigits}` : ' NPSN';
    })
    .replace(/\s+/g, ' ')
    .trim();
}

export default function TTSHandler() {
  const { content } = useCMS();
  const isEnabled = content.isTextToSpeechEnabled;

  useEffect(() => {
    if (!isEnabled) {
      window.speechSynthesis.cancel();
      return;
    }

    // Use a flag to prevent rapid re-triggering
    let isSpeaking = false;

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      // Find the closest interactive/text element
      const readableElement = target.closest('p, h1, h2, h3, h4, h5, h6, button, a, span, li');
      if (!readableElement) return;

      const rawText = readableElement.textContent?.trim();
      
      // Basic validation: must have text, not too long, and not just whitespace
      if (rawText && rawText.length > 0 && rawText.length < 500) {
        // Simple check to avoid restarting constantly if hovering within the same element
        if (window.speechSynthesis.speaking && isSpeaking) return;

        window.speechSynthesis.cancel();
        
        const spokenText = formatTextForSpeech(rawText);
        const utterance = new SpeechSynthesisUtterance(spokenText);
        utterance.lang = 'id-ID';
        
        utterance.onstart = () => { isSpeaking = true; };
        utterance.onend = () => { isSpeaking = false; };
        utterance.onerror = () => { isSpeaking = false; };

        window.speechSynthesis.speak(utterance);
      }
    };

    // 'mouseover' bubbles, which is what we want for document-level delegation
    document.addEventListener('mouseover', handleMouseOver);
    
    return () => {
      document.removeEventListener('mouseover', handleMouseOver);
      window.speechSynthesis.cancel();
    };
  }, [isEnabled]);

  return null;
}
