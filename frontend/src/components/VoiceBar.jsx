import { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Send, X, ChefHat, Volume2 } from 'lucide-react';
import { api, MOCK } from '../api.js';

const EXAMPLE_QUERIES = [
  "What's expiring this week?",
  "Priya is sick with fever",
  "How many salmon portions left?",
  "Run lottery for waitstaff",
  "What recipes can we make tonight?",
];

const MOCK_VOICE_RESPONSE = "Chef, you have salmon expiring June 28th and chicken stock June 30th. Marcus Chen's food handler card is also due July 9th. Shall I send him a reminder now?";

export default function VoiceBar() {
  const [isListening, setIsListening] = useState(false);
  const [inputText, setInputText] = useState('');
  const [response, setResponse] = useState('');
  const [typedResponse, setTypedResponse] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showPanel, setShowPanel] = useState(false);
  const [hasSpeech, setHasSpeech] = useState(false);
  const recogRef = useRef(null);
  const typingTimer = useRef(null);

  useEffect(() => {
    const SRClass = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SRClass) {
      setHasSpeech(true);
      const r = new SRClass();
      r.continuous = false;
      r.interimResults = true;
      r.lang = 'en-US';
      r.onresult = (e) => {
        const text = e.results[e.results.length - 1][0].transcript;
        setInputText(text);
      };
      r.onerror = () => setIsListening(false);
      r.onend = () => setIsListening(false);
      recogRef.current = r;
    }
    return () => { if (typingTimer.current) clearTimeout(typingTimer.current); };
  }, []);

  const typeText = (text) => {
    setShowPanel(true);
    setTypedResponse('');
    setIsTyping(true);
    let i = 0;
    const type = () => {
      if (i < text.length) {
        setTypedResponse(text.slice(0, i + 1));
        i++;
        typingTimer.current = setTimeout(type, 18);
      } else {
        setIsTyping(false);
        // Speak response aloud
        if (window.speechSynthesis) {
          const utt = new SpeechSynthesisUtterance(text);
          utt.rate = 0.95;
          utt.pitch = 0.9;
          window.speechSynthesis.speak(utt);
        }
      }
    };
    type();
  };

  const submit = async (text) => {
    const q = text || inputText;
    if (!q.trim()) return;
    setInputText('');
    setResponse('');
    const result = await api.voiceCommand(q);
    const responseText = result?.response_text || MOCK_VOICE_RESPONSE;
    setResponse(responseText);
    typeText(responseText);
  };

  const toggleListen = () => {
    if (isListening) {
      recogRef.current?.stop();
    } else if (hasSpeech) {
      setInputText('');
      recogRef.current?.start();
      setIsListening(true);
    }
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 pointer-events-none">
      <div className="max-w-4xl mx-auto px-4 pb-3 pointer-events-auto">
        {/* Response panel */}
        {showPanel && (
          <div className="mb-2 glass border border-[#C9A84C]/25 rounded-xl p-4 shadow-gold page-enter">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3 flex-1">
                <div className="w-8 h-8 rounded-full bg-[#C9A84C]/12 border border-[#C9A84C]/25 flex items-center justify-center shrink-0">
                  <ChefHat size={14} className="text-[#C9A84C]" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-display text-xs font-bold text-[#C9A84C] tracking-wider">GORDÓN</span>
                    {isTyping && (
                      <span className="flex gap-0.5">
                        {[0, 1, 2].map(i => (
                          <span key={i} className="w-1 h-1 rounded-full bg-[#C9A84C]/50 animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
                        ))}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-200 leading-relaxed">{typedResponse}</p>
                  {!isTyping && typedResponse && (
                    <div className="flex items-center gap-2 mt-3 flex-wrap">
                      <button className="btn-gold text-xs px-3 py-1.5">Yes, do it</button>
                      <button className="btn-ghost text-xs px-3 py-1.5">Not now</button>
                      <button
                        onClick={() => { if (window.speechSynthesis) window.speechSynthesis.speak(new SpeechSynthesisUtterance(response)); }}
                        className="flex items-center gap-1 text-[11px] text-gray-600 hover:text-[#C9A84C] transition-colors ml-auto"
                      >
                        <Volume2 size={11} /> Replay
                      </button>
                    </div>
                  )}
                </div>
              </div>
              <button onClick={() => { setShowPanel(false); window.speechSynthesis?.cancel(); }} className="p-1 hover:bg-[#2A2A2A] rounded-lg transition-colors">
                <X size={13} className="text-gray-600" />
              </button>
            </div>
          </div>
        )}

        {/* Voice bar */}
        <div className="glass border border-[#2A2A2A] rounded-xl p-3 shadow-card">
          <div className="flex items-center gap-3">
            {/* Mic */}
            <button
              onClick={toggleListen}
              className={`flex items-center justify-center w-9 h-9 rounded-lg border shrink-0 transition-all duration-150 ${
                isListening
                  ? 'bg-red-600/15 border-red-500/50 text-red-400 animate-pulse'
                  : hasSpeech
                  ? 'bg-[#C9A84C]/8 border-[#C9A84C]/25 text-[#C9A84C] hover:bg-[#C9A84C]/15'
                  : 'bg-[#1A1A1A] border-[#2A2A2A] text-gray-700 cursor-not-allowed'
              }`}
              disabled={!hasSpeech}
            >
              {isListening ? <MicOff size={15} /> : <Mic size={15} />}
            </button>

            <div className="flex-1">
              <input
                type="text"
                value={inputText}
                onChange={e => setInputText(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && submit()}
                placeholder={isListening ? '🎙️ Listening...' : "🎙️ Speak to GORDÓN — What's expiring this week?"}
                className="w-full bg-transparent text-sm text-white placeholder-gray-600 outline-none"
              />
            </div>

            <button
              onClick={() => submit()}
              disabled={!inputText.trim()}
              className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 transition-all ${
                inputText.trim() ? 'bg-[#C9A84C]/10 border-[#C9A84C]/30 text-[#C9A84C] hover:bg-[#C9A84C]/20' : 'border-[#2A2A2A] text-gray-700 cursor-not-allowed'
              }`}
            >
              <Send size={13} />
            </button>

            <div className="hidden sm:flex items-center gap-1 px-2 py-1 rounded bg-[#1A1A1A] border border-[#2A2A2A] shrink-0">
              <span className="text-[9px] text-gray-700">🎙️ Powered by</span>
              <span className="text-[9px] font-bold text-[#C9A84C]/60">Voice Cursor</span>
            </div>
          </div>

          {/* Chips */}
          <div className="flex items-center gap-1.5 mt-2 flex-wrap">
            <span className="text-[10px] text-gray-700">Try:</span>
            {EXAMPLE_QUERIES.map((q, i) => (
              <button
                key={i}
                onClick={() => submit(q)}
                className="text-[10px] text-gray-600 hover:text-[#C9A84C] px-2 py-0.5 rounded bg-[#141414] border border-[#222] hover:border-[#C9A84C]/25 transition-colors"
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
