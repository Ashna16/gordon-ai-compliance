import { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Send, X, ChefHat } from 'lucide-react';

const MOCK_RESPONSE =
  "Chef, you have salmon expiring June 28th and chicken stock June 30th. Marcus Chen's food handler card is also due July 9th. Shall I send him a reminder now?";

const EXAMPLE_QUERIES = [
  "What's expiring this week?",
  "What's my current compliance score?",
  "Show me critical alerts",
  "When's the next inspection?",
];

declare global {
  interface Window {
    SpeechRecognition?: new () => SpeechRecognition;
    webkitSpeechRecognition?: new () => SpeechRecognition;
  }
}

interface SpeechRecognition extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start(): void;
  stop(): void;
  onresult: ((event: SpeechRecognitionEvent) => void) | null;
  onerror: ((event: Event) => void) | null;
  onend: (() => void) | null;
}

interface SpeechRecognitionEvent extends Event {
  results: SpeechRecognitionResultList;
}

interface SpeechRecognitionResultList {
  length: number;
  item(index: number): SpeechRecognitionResult;
  [index: number]: SpeechRecognitionResult;
}

interface SpeechRecognitionResult {
  length: number;
  item(index: number): SpeechRecognitionAlternative;
  [index: number]: SpeechRecognitionAlternative;
}

interface SpeechRecognitionAlternative {
  transcript: string;
  confidence: number;
}

export default function VoiceBar() {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [inputText, setInputText] = useState('');
  const [typedResponse, setTypedResponse] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showResponse, setShowResponse] = useState(false);
  const [hasSpeechAPI, setHasSpeechAPI] = useState(false);
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const typingRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const SpeechRecognitionClass = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognitionClass) {
      setHasSpeechAPI(true);
      const recognition = new SpeechRecognitionClass();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = 'en-US';
      recognition.onresult = (event: SpeechRecognitionEvent) => {
        const result = event.results[event.results.length - 1];
        const text = result[0].transcript;
        setTranscript(text);
        setInputText(text);
      };
      recognition.onerror = () => setIsListening(false);
      recognition.onend = () => {
        setIsListening(false);
      };
      recognitionRef.current = recognition;
    }
    return () => { if (typingRef.current) clearTimeout(typingRef.current); };
  }, []);

  const startListening = () => {
    if (recognitionRef.current && hasSpeechAPI) {
      setIsListening(true);
      setTranscript('');
      recognitionRef.current.start();
    }
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
    setIsListening(false);
  };

  const typeResponse = (text: string) => {
    setShowResponse(true);
    setTypedResponse('');
    setIsTyping(true);
    let i = 0;
    const type = () => {
      if (i < text.length) {
        setTypedResponse(text.slice(0, i + 1));
        i++;
        typingRef.current = setTimeout(type, 22);
      } else {
        setIsTyping(false);
      }
    };
    type();
  };

  const handleSubmit = (text?: string) => {
    const query = text || inputText;
    if (!query.trim()) return;
    setInputText('');
    setTranscript('');
    typeResponse(MOCK_RESPONSE);
  };

  const closeResponse = () => {
    setShowResponse(false);
    setTypedResponse('');
    if (typingRef.current) clearTimeout(typingRef.current);
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 pointer-events-none">
      <div className="max-w-5xl mx-auto px-4 pb-4 pointer-events-auto">
        {/* Response panel */}
        {showResponse && (
          <div className="mb-3 bg-[#111111] border border-[#C9A84C]/30 rounded-xl p-4 shadow-gold animate-[slideUp_0.3s_ease-out]">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3 flex-1">
                <div className="w-7 h-7 rounded-full bg-[#C9A84C]/15 border border-[#C9A84C]/30 flex items-center justify-center shrink-0 mt-0.5">
                  <ChefHat size={13} className="text-[#C9A84C]" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[11px] font-bold text-[#C9A84C] uppercase tracking-wider">GORDÓN</span>
                    {isTyping && (
                      <span className="flex gap-0.5">
                        {[0, 1, 2].map(i => (
                          <span
                            key={i}
                            className="w-1 h-1 rounded-full bg-[#C9A84C]/60 animate-bounce"
                            style={{ animationDelay: `${i * 0.15}s` }}
                          />
                        ))}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-200 leading-relaxed">{typedResponse}</p>
                  {!isTyping && typedResponse && (
                    <div className="flex items-center gap-2 mt-3">
                      <button className="btn-gold text-xs px-3 py-1.5">
                        Yes, send reminder
                      </button>
                      <button className="btn-ghost text-xs px-3 py-1.5">
                        Not now
                      </button>
                    </div>
                  )}
                </div>
              </div>
              <button
                onClick={closeResponse}
                className="p-1 hover:bg-[#2A2A2A] rounded-lg transition-colors"
              >
                <X size={14} className="text-gray-600" />
              </button>
            </div>
          </div>
        )}

        {/* Voice input bar */}
        <div className="bg-[#111111] border border-[#2A2A2A] rounded-xl p-3 shadow-2xl backdrop-blur-sm">
          <div className="flex items-center gap-3">
            {/* Mic button */}
            <button
              onClick={isListening ? stopListening : startListening}
              className={`flex items-center justify-center w-9 h-9 rounded-lg border transition-all duration-200 shrink-0 ${
                isListening
                  ? 'bg-red-600/20 border-red-500/60 text-red-400 animate-pulse'
                  : hasSpeechAPI
                  ? 'bg-[#C9A84C]/10 border-[#C9A84C]/30 text-[#C9A84C] hover:bg-[#C9A84C]/20'
                  : 'bg-[#2A2A2A] border-[#3A3A3A] text-gray-600 cursor-not-allowed'
              }`}
              disabled={!hasSpeechAPI}
              title={hasSpeechAPI ? (isListening ? 'Stop listening' : 'Click to speak') : 'Voice not available in this browser'}
            >
              {isListening ? <MicOff size={16} /> : <Mic size={16} />}
            </button>

            {/* Input */}
            <div className="flex-1 relative">
              <input
                type="text"
                value={inputText}
                onChange={e => setInputText(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSubmit()}
                placeholder={isListening ? '🎙️ Listening...' : "🎙️ Speak to GORDÓN — What's expiring this week?"}
                className="w-full bg-transparent text-sm text-white placeholder-gray-600 outline-none"
              />
              {isListening && transcript && (
                <p className="absolute -top-5 left-0 text-[10px] text-gray-500">Heard: "{transcript}"</p>
              )}
            </div>

            {/* Send */}
            <button
              onClick={() => handleSubmit()}
              disabled={!inputText.trim()}
              className={`flex items-center justify-center w-9 h-9 rounded-lg border transition-all duration-200 shrink-0 ${
                inputText.trim()
                  ? 'bg-[#C9A84C]/15 border-[#C9A84C]/40 text-[#C9A84C] hover:bg-[#C9A84C]/25'
                  : 'border-[#2A2A2A] text-gray-700 cursor-not-allowed'
              }`}
            >
              <Send size={14} />
            </button>

            {/* Badge */}
            <div className="hidden sm:flex items-center gap-1 px-2 py-1 rounded-md bg-[#1A1A1A] border border-[#2A2A2A] shrink-0">
              <span className="text-[9px] text-gray-600 tracking-wider">Voice by</span>
              <span className="text-[9px] font-bold text-[#C9A84C]/70">Voice Cursor</span>
            </div>
          </div>

          {/* Example queries */}
          <div className="flex items-center gap-2 mt-2.5 flex-wrap">
            <span className="text-[10px] text-gray-700">Try:</span>
            {EXAMPLE_QUERIES.map((q, i) => (
              <button
                key={i}
                onClick={() => handleSubmit(q)}
                className="text-[10px] text-gray-600 hover:text-[#C9A84C] px-2 py-0.5 rounded-md bg-[#1A1A1A] border border-[#2A2A2A] hover:border-[#C9A84C]/30 transition-colors"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
