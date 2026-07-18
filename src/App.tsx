import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Gift,
  BookOpen,
  Music,
  MessageSquare,
  ShieldAlert,
  Sparkles,
  Heart,
  HelpCircle,
  Calendar,
  ChevronLeft,
  ChevronDown,
  ArrowLeft,
  ArrowRight,
  Camera,
  Search,
  CheckCircle2,
  XCircle,
  Clock,
  Award,
  Users,
  Sparkle,
  Bookmark,
  Compass,
  AlertCircle,
  Maximize2,
  Minimize2,
  Flame,
  Coins,
  QrCode,
  Smile,
  Ban,
  Check
} from 'lucide-react';
import { GIFTS, CLASSMATES } from './data';
import { Gift as GiftType, Classmate } from './types';

// Map icon string names to Lucide icon components
const IconMap: { [key: string]: any } = {
  Gift,
  BookOpen,
  Music,
  MessageSquare,
  ShieldAlert,
  Sparkles,
  Heart,
  HelpCircle,
  Calendar,
  Award
};

const PENALTIES = [
  "Song ca 1 bài cùng 1 bạn khác giới bất kì trong lớp 🎤",
  "Hít đất 10 cái 💪",
  "Squat 20 cái 🏋️",
  "Uống 1 cốc hoặc 2 chén 🍻",
  "Nhảy theo trend Tiktok 💃",
  "Nhảy lặc cò cò trong 20s chân không chạm đất 🦿",
  "Đọc bảng cửu chương từ 1 đến 9, sai đọc lại 🔢"
];

class SoundEffects {
  private static ctx: AudioContext | null = null;

  private static init() {
    if (!this.ctx) {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioContextClass) {
        this.ctx = new AudioContextClass();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  // School Bell / Retro Alarm
  static playSchoolBell() {
    const ctx = this.init();
    if (!ctx) return;
    const now = ctx.currentTime;
    
    // Play multiple chime notes (C6, E6, G6)
    const notes = [1046.50, 1318.51, 1567.98];
    notes.forEach((freq, index) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + index * 0.15);
      
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.15, now + index * 0.15 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + index * 0.15 + 0.6);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start(now + index * 0.15);
      osc.stop(now + index * 0.15 + 0.6);
    });
  }

  // Transition / Shh / Silence sound
  static playHush() {
    const ctx = this.init();
    if (!ctx) return;
    const now = ctx.currentTime;
    
    // Low frequency sine wave sweeping down
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(523.25, now); // C5
    osc.frequency.exponentialRampToValueAtTime(130.81, now + 0.4); // C3
    
    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start(now);
    osc.stop(now + 0.5);
  }

  // Camera snap & flash sound
  static playCameraSnap() {
    const ctx = this.init();
    if (!ctx) return;
    const now = ctx.currentTime;
    
    // Noise buffer for the mechanical snap sound
    const bufferSize = ctx.sampleRate * 0.12; // 120ms
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    
    // Highpass filter for the metal click
    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(1200, now);
    
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    
    noise.start(now);
    noise.stop(now + 0.12);
    
    // Add a quick high-pitched beep representing the digital lock-on
    const beep = ctx.createOscillator();
    const beepGain = ctx.createGain();
    beep.type = 'sine';
    beep.frequency.setValueAtTime(2637.02, now + 0.05); // E7
    beepGain.gain.setValueAtTime(0.05, now + 0.05);
    beepGain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    
    beep.connect(beepGain);
    beepGain.connect(ctx.destination);
    beep.start(now + 0.05);
    beep.stop(now + 0.15);
  }

  // Quiz Correct Chime
  static playCorrect() {
    const ctx = this.init();
    if (!ctx) return;
    const now = ctx.currentTime;
    
    // Uplifting arpeggio: C5 -> E5 -> G5 -> C6
    const freqs = [523.25, 659.25, 783.99, 1046.50];
    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + idx * 0.1);
      
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.12, now + idx * 0.1 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.1 + 0.4);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start(now + idx * 0.1);
      osc.stop(now + idx * 0.1 + 0.45);
    });
  }

  // Quiz Wrong Buzz
  static playWrong() {
    const ctx = this.init();
    if (!ctx) return;
    const now = ctx.currentTime;
    
    // Muted flat buzz
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc1.type = 'sawtooth';
    osc1.frequency.setValueAtTime(140, now);
    
    osc2.type = 'sawtooth';
    osc2.frequency.setValueAtTime(143, now); // slightly detuned for chorus/buzz effect
    
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.linearRampToValueAtTime(0.12, now + 0.15);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
    
    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(ctx.destination);
    
    osc1.start(now);
    osc2.start(now);
    
    osc1.stop(now + 0.35);
    osc2.stop(now + 0.35);
  }

  // Subtle Interface Click
  static playClick() {
    const ctx = this.init();
    if (!ctx) return;
    const now = ctx.currentTime;
    
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1200, now);
    osc.frequency.exponentialRampToValueAtTime(600, now + 0.03);
    
    gain.gain.setValueAtTime(0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start(now);
    osc.stop(now + 0.04);
  }
}

export default function App() {
  // Navigation & Game State
  const [view, setView] = useState<'home' | 'gift-detail' | 'guess-game'>('home');
  const [selectedGift, setSelectedGift] = useState<GiftType | null>(null);
  
  // Gift Mini-game states
  const [quizMode, setQuizMode] = useState<boolean>(false);
  const [selectedAnswerIndex, setSelectedAnswerIndex] = useState<number | null>(null);
  const [answerSubmitted, setAnswerSubmitted] = useState<boolean>(false);
  const [isCorrect, setIsCorrect] = useState<boolean>(false);
  const [selectedChoice, setSelectedChoice] = useState<'reward' | 'challenge' | null>(null);
  const [openedGifts, setOpenedGifts] = useState<{ [id: number]: { tried: boolean; correct: boolean } }>({});
  
  // Classmate guessing states
  const [selectedClassmate, setSelectedClassmate] = useState<Classmate | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [genderFilter, setGenderFilter] = useState<'all' | 'male' | 'female'>('all');
  const [revealedClassmates, setRevealedClassmates] = useState<number[]>([]);

  // Classmate list in state for interactive real-time coordinate updates
  const [classmatesList, setClassmatesList] = useState<Classmate[]>(() => {
    try {
      const saved = localStorage.getItem('classmates_coords_v1');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {}
    return CLASSMATES;
  });

  // Coordinate Editor states
  const [adminMode, setAdminMode] = useState<boolean>(false);
  const [showPenaltyModal, setShowPenaltyModal] = useState<boolean>(false);
  const [selectedPenaltyIndex, setSelectedPenaltyIndex] = useState<number | null>(null); // null means not selected, 0-6 represent penalty list, -1 represents "THA & ĐÓNG QUỸ"
  const [showQrPanel, setShowQrPanel] = useState<boolean>(false);
  const [editingClassmateId, setEditingClassmateId] = useState<number | null>(null);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [showPasswordPrompt, setShowPasswordPrompt] = useState<boolean>(false);
  const [passwordInput, setPasswordInput] = useState<string>('');
  const [passwordError, setPasswordError] = useState<string>('');
  const [mousePos, setMousePos] = useState<{ x: number; y: number; show: boolean }>({ x: 0, y: 0, show: false });
  const [markerSize, setMarkerSize] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('classmates_marker_size_v1');
      return saved ? Number(saved) : 24; // Smaller default of 24px as requested
    } catch (e) {
      return 24;
    }
  });

  const handleUpdateMarkerSize = (newSize: number) => {
    setMarkerSize(newSize);
    localStorage.setItem('classmates_marker_size_v1', String(newSize));
  };

  const handleUpdateCoord = (id: number, x: number, y: number) => {
    const updated = classmatesList.map(c => 
      c.id === id ? { ...c, x: Number(x.toFixed(1)), y: Number(y.toFixed(1)) } : c
    );
    setClassmatesList(updated);
    localStorage.setItem('classmates_coords_v1', JSON.stringify(updated));
    
    // Update selectedClassmate if it is the one being edited, to show updated coordinates
    if (selectedClassmate && selectedClassmate.id === id) {
      setSelectedClassmate(updated.find(c => c.id === id) || null);
    }
  };

  const handleUpdateClassmateInfo = (id: number, fields: Partial<Classmate>) => {
    const updated = classmatesList.map(c => 
      c.id === id ? { ...c, ...fields } : c
    );
    setClassmatesList(updated);
    localStorage.setItem('classmates_coords_v1', JSON.stringify(updated));
    
    // Update selectedClassmate if it is the one being edited, to show updated coordinates
    if (selectedClassmate && selectedClassmate.id === id) {
      setSelectedClassmate(updated.find(c => c.id === id) || null);
    }
  };

  const handleResetCoords = () => {
    if (window.confirm('Bạn có chắc chắn muốn khôi phục lại tọa độ và thông tin mặc định ban đầu không?')) {
      setClassmatesList(CLASSMATES);
      localStorage.removeItem('classmates_coords_v1');
      setEditingClassmateId(null);
      alert('Đã khôi phục lại tọa độ mặc định thành công!');
    }
  };

  const handleCopyCode = () => {
    const codeString = `export const CLASSMATES: Classmate[] = [\n` + 
      classmatesList.map(c => {
        const avatarField = c.avatarUrl ? `, avatarUrl: "${c.avatarUrl.replace(/"/g, '\\"')}"` : '';
        return `  { id: ${c.id}, name: "${c.name.replace(/"/g, '\\"')}", nickname: "${c.nickname.replace(/"/g, '\\"')}", role: "${c.role.replace(/"/g, '\\"')}", memory: "${c.memory.replace(/"/g, '\\"')}", gender: "${c.gender}", x: ${c.x}, y: ${c.y}, row: "${c.row}"${avatarField} }`;
      }).join(',\n') +
      `\n];`;
    
    navigator.clipboard.writeText(codeString)
      .then(() => {
        alert('Đã sao chép mã danh sách CLASSMATES mới vào khay nhớ tạm! Hãy mở tệp /src/data.ts và dán đè lên mảng CLASSMATES cũ để lưu vĩnh viễn.');
      })
      .catch(() => {
        // Fallback if clipboard API is not permitted or fails in iframe
        const textArea = document.createElement("textarea");
        textArea.value = codeString;
        document.body.appendChild(textArea);
        textArea.select();
        try {
          document.execCommand('copy');
          alert('Đã sao chép mã danh sách CLASSMATES mới vào khay nhớ tạm (fallback)! Hãy mở tệp /src/data.ts và dán đè lên mảng CLASSMATES cũ để lưu vĩnh viễn.');
        } catch (err) {
          console.error('Không thể sao chép: ', err);
          alert('Không thể tự động sao chép do giới hạn bảo mật trình duyệt trong iframe. Vui lòng xem mã ở ô hỗ trợ bên dưới để sao chép thủ công.');
        }
        document.body.removeChild(textArea);
      });
  };

  // Sound toggle visual indicator (humorous class sound effects)
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  // Stats calculation
  const totalCorrectGifts = Object.values(openedGifts).filter((g: any) => g.correct).length;
  const totalRevealedPeople = revealedClassmates.filter(id => id <= 40).length;

  const handleOpenGiftClick = (gift: GiftType) => {
    if (soundEnabled) {
      SoundEffects.playClick();
    }
    setSelectedGift(gift);
    setView('gift-detail');
    
    const wasCorrect = openedGifts[gift.id]?.correct || false;
    setQuizMode(true);
    setSelectedAnswerIndex(wasCorrect ? gift.question.correctAnswerIndex : null);
    setAnswerSubmitted(wasCorrect);
    setIsCorrect(wasCorrect);
    setSelectedChoice(wasCorrect ? 'reward' : null);
  };

  const handleStartQuiz = () => {
    if (soundEnabled) {
      SoundEffects.playClick();
    }
    setQuizMode(true);
  };

  const handleSelectAnswer = (index: number) => {
    if (answerSubmitted) return;
    if (soundEnabled) {
      SoundEffects.playClick();
    }
    setSelectedAnswerIndex(index);
  };

  const handleSubmitAnswer = () => {
    if (selectedGift === null || selectedAnswerIndex === null || answerSubmitted) return;
    
    const correct = selectedAnswerIndex === selectedGift.question.correctAnswerIndex;
    setIsCorrect(correct);
    setAnswerSubmitted(true);
    setSelectedChoice(correct ? 'reward' : null);
    
    if (soundEnabled) {
      if (correct) {
        SoundEffects.playCorrect();
      } else {
        SoundEffects.playWrong();
      }
    }
    
    // Track opened gift status
    setOpenedGifts(prev => ({
      ...prev,
      [selectedGift.id]: { tried: true, correct }
    }));
  };

  const handleResetGift = () => {
    if (soundEnabled) {
      SoundEffects.playClick();
    }
    setSelectedAnswerIndex(null);
    setAnswerSubmitted(false);
    setIsCorrect(false);
    setSelectedChoice(null);
    setSelectedPenaltyIndex(null);
    setQuizMode(true);
  };

  const handleClassmateClick = (classmate: Classmate) => {
    setSelectedClassmate(classmate);
    if (!revealedClassmates.includes(classmate.id)) {
      setRevealedClassmates(prev => [...prev, classmate.id]);
      if (soundEnabled) {
        SoundEffects.playCameraSnap();
      }
    } else {
      if (soundEnabled) {
        SoundEffects.playClick();
      }
    }
  };

  const handleBackToHome = () => {
    if (soundEnabled) {
      SoundEffects.playClick();
    }
    setView('home');
    setSelectedGift(null);
    setSelectedClassmate(null);
    setSelectedPenaltyIndex(null);
  };

  const getGameImagePath = (name: string): string => {
    const normalized = name
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D');
    
    const parts = normalized.split(/\s+/);
    const camelCaseName = parts.map(part => {
      if (!part) return '';
      return part.charAt(0).toUpperCase() + part.slice(1).toLowerCase();
    }).join('');
    
    return `${(import.meta as any).env.BASE_URL}game/${camelCaseName}.jpg`;
  };

  // Helper to get stylized profile avatar (with image path and robust SVG vector fallback)
  const getAvatarSvg = (classmate: Classmate) => {
    const seed = classmate.id * 17;
    const isMale = classmate.gender === 'male';
    
    // Choose color palettes
    const hairColors = isMale 
      ? ['#1a1a1a', '#2c3e50', '#34495e', '#111'] 
      : ['#2c3e50', '#34495e', '#5a3d28', '#1a1a1a'];
    const bgColors = ['#f59e0b', '#10b981', '#3b82f6', '#ec4899', '#8b5cf6', '#ef4444', '#06b6d4'];
    
    const hairColor = hairColors[seed % hairColors.length];
    const bgColor = bgColors[seed % bgColors.length];
    
    let fallbackSvg;
    if (isMale) {
      fallbackSvg = (
        <svg viewBox="0 0 100 100" className="w-full h-full rounded-full">
          <circle cx="50" cy="50" r="50" fill={bgColor} />
          {/* Face */}
          <path d="M30,45 C30,30 70,30 70,45 C70,65 30,65 30,45 Z" fill="#fbcfe8" />
          {/* Eyes */}
          <circle cx="43" cy="45" r="4" fill="#2c3e50" />
          <circle cx="57" cy="45" r="4" fill="#2c3e50" />
          {/* Hair */}
          <path d="M25,40 C30,22 70,22 75,40 C75,40 80,18 50,18 C20,18 25,40 25,40 Z" fill={hairColor} />
          {/* Mouth */}
          <path d="M42,55 Q50,62 58,55" stroke="#e11d48" strokeWidth="3" fill="none" strokeLinecap="round" />
          {/* Glasses for some */}
          {seed % 3 === 0 && (
            <>
              <circle cx="43" cy="45" r="7" stroke="#374151" strokeWidth="2.5" fill="none" />
              <circle cx="57" cy="45" r="7" stroke="#374151" strokeWidth="2.5" fill="none" />
              <line x1="50" y1="45" x2="52" y2="45" stroke="#374151" strokeWidth="2" />
            </>
          )}
        </svg>
      );
    } else {
      fallbackSvg = (
        <svg viewBox="0 0 100 100" className="w-full h-full rounded-full">
          <circle cx="50" cy="50" r="50" fill={bgColor} />
          {/* Face */}
          <path d="M32,45 C32,32 68,32 68,45 C68,63 32,63 32,45 Z" fill="#ffe4e6" />
          {/* Eyes */}
          <circle cx="42" cy="44" r="3.5" fill="#1e293b" />
          <circle cx="58" cy="44" r="3.5" fill="#1e293b" />
          {/* Blush */}
          <circle cx="37" cy="50" r="4" fill="#f43f5e" opacity="0.4" />
          <circle cx="63" cy="50" r="4" fill="#f43f5e" opacity="0.4" />
          {/* Long Hair */}
          <path d="M25,45 C22,65 24,80 27,85 C29,85 32,50 32,40 C35,24 65,24 68,40 C68,50 71,85 73,85 C76,80 78,65 75,45 C73,20 27,20 25,45 Z" fill={hairColor} />
          {/* Bangs */}
          <path d="M30,36 C40,26 60,26 70,36" stroke={hairColor} strokeWidth="6" strokeLinecap="round" fill="none" />
          {/* Smile */}
          <path d="M44,53 Q50,58 56,53" stroke="#e11d48" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          {/* Hair bow */}
          {seed % 2 === 0 && (
            <path d="M42,20 C46,15 54,15 58,20" stroke="#f43f5e" strokeWidth="4" strokeLinecap="round" fill="none" />
          )}
        </svg>
      );
    }

    return (
      <div className="w-full h-full rounded-full relative overflow-hidden bg-brand-cream/40">
        <img
          src={classmate.avatarUrl || getGameImagePath(classmate.name)}
          alt={classmate.name}
          className="w-full h-full rounded-full object-cover absolute inset-0 z-10"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
          referrerPolicy="no-referrer"
        />
        <div className="w-full h-full absolute inset-0 z-0">
          {fallbackSvg}
        </div>
      </div>
    );
  };

  const renderBeachStage = () => {
    return (
      <div 
        onClick={(e) => {
          if (!adminMode || !editingClassmateId) return;
          const rect = e.currentTarget.getBoundingClientRect();
          const x = ((e.clientX - rect.left) / rect.width) * 100;
          const y = ((e.clientY - rect.top) / rect.height) * 100;
          handleUpdateCoord(editingClassmateId, x, y);
        }}
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          setMousePos({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
            show: true
          });
        }}
        onMouseEnter={() => setMousePos(prev => ({ ...prev, show: true }))}
        onMouseLeave={() => setMousePos(prev => ({ ...prev, show: false }))}
        className={`relative rounded-xl overflow-hidden shadow-inner border-2 border-brand-dark aspect-[16/9] w-full select-none bg-slate-950 transition-all cursor-none ${
          adminMode && editingClassmateId ? 'ring-4 ring-brand-orange ring-offset-2' : ''
        }`}
      >
        
        {/* Admin mode instruction banner overlay */}
        {adminMode && (
          <div className="absolute top-2 left-2 right-2 bg-brand-orange/95 text-white text-[10px] sm:text-xs font-bold py-1.5 px-3 rounded-lg shadow-lg z-30 flex items-center justify-between backdrop-blur-sm border border-white/20">
            <span>
              {editingClassmateId 
                ? `🎯 ĐANG CÂN CHỈNH: Click vào vị trí khuôn mặt của "${classmatesList.find(c => c.id === editingClassmateId)?.name}" trên ảnh bãi biển để gán tọa độ.` 
                : '⚠️ CHẾ ĐỘ CHỈNH SỬA: Chọn một bạn học bên dưới, hoặc click vào một pin bất kỳ để sửa.'}
            </span>
            <button 
              onClick={(e) => { e.stopPropagation(); setAdminMode(false); }}
              className="bg-brand-dark text-white text-[9px] px-2 py-0.5 rounded border border-white/10 hover:bg-brand-dark/80 cursor-pointer"
            >
              Đóng
            </button>
          </div>
        )}

        {/* The base nostalgic beach photo we generated */}
        <img 
          src="/src/assets/images/C8_SamSon.png" 
          alt="12C8 beach group photo" 
          className="w-full h-full object-cover opacity-85"
          referrerPolicy="no-referrer"
        />

        {/* Dark retro grainy overlay */}
        <div className="absolute inset-0 bg-slate-900/10 mix-blend-overlay pointer-events-none" />

        {/* Custom blinking arrow cursor follower */}
        {mousePos.show && (
          <div 
            className="custom-mouse-follower absolute pointer-events-none z-50 animate-custom-blink"
            style={{
              left: `${mousePos.x - 2}px`,
              top: `${mousePos.y - 2}px`,
            }}
          >
            {/* Retro Orange Blinking Arrow SVG pointing top-left */}
            <svg 
              width="28" 
              height="28" 
              viewBox="0 0 24 24" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg" 
              className="filter drop-shadow-[2px_2px_0px_rgba(26,26,26,1)]"
            >
              <path 
                d="M2 2L18 10L11 12L9 19L2 2Z" 
                fill="#D46A43" 
                stroke="#1A1A1A" 
                strokeWidth="2.5" 
                strokeLinejoin="round"
              />
              <circle cx="9" cy="9" r="1.5" fill="#FFFFFF" className="animate-ping opacity-75" />
            </svg>
          </div>
        )}


        {/* Orange digital timestamp in bottom-right corner matching actual photo perfectly! */}
        <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 font-mono font-bold text-brand-orange text-xs sm:text-base md:text-xl tracking-wider select-none pointer-events-none filter drop-shadow">
          2011/05/21 16:00
        </div>

        {/* Fullscreen / Minimize Toggle Floating Icon Button at top-right corner of photo! */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setIsFullscreen(!isFullscreen);
          }}
          className="absolute top-2 right-2 bg-brand-dark/90 hover:bg-brand-orange text-white p-1.5 sm:p-2.5 rounded-xl border-2 border-brand-dark/30 transition-all z-35 shadow-md cursor-pointer flex items-center gap-1.5 text-[10px] sm:text-xs font-bold active:scale-95 hover:scale-105"
          title={isFullscreen ? "Thu nhỏ lại" : "Phóng to toàn màn hình"}
        >
          {isFullscreen ? (
            <>
              <Minimize2 className="w-3 sm:w-4 h-3 sm:h-4 text-white" />
              <span>Thu nhỏ</span>
            </>
          ) : (
            <>
              <Maximize2 className="w-3 sm:w-4 h-3 sm:h-4 text-white" />
              <span>Toàn màn hình</span>
            </>
          )}
        </button>

        {/* Overlay representing classmates' face markers */}
        {classmatesList.filter((c) => c.id <= 40).map((classmate) => {
          const isRevealed = revealedClassmates.includes(classmate.id);
          const isSelected = selectedClassmate?.id === classmate.id;
          const isBeingEdited = editingClassmateId === classmate.id;
          
          return (
            <button
              key={classmate.id}
              onClick={(e) => {
                if (adminMode) {
                  e.stopPropagation();
                  setEditingClassmateId(classmate.id);
                  setSelectedClassmate(classmate);
                } else {
                  handleClassmateClick(classmate);
                }
              }}
              className={`absolute group cursor-pointer -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-brand-orange active:scale-90 duration-100 ${
                isBeingEdited && adminMode
                  ? 'ring-4 ring-rose-500 z-40 animate-pulse scale-115 shadow-lg shadow-rose-500/40'
                  : isSelected 
                    ? 'ring-4 ring-brand-orange z-30 scale-110 shadow-lg shadow-brand-orange/40' 
                    : 'hover:scale-110 z-20 hover:z-30'
              }`}
              style={{ 
                left: `${classmate.x}%`, 
                top: `${classmate.y}%`,
                width: isBeingEdited && adminMode ? `${markerSize * 1.4}px` : isSelected ? `${markerSize * 1.4}px` : `${markerSize}px`,
                height: isBeingEdited && adminMode ? `${markerSize * 1.4}px` : isSelected ? `${markerSize * 1.4}px` : `${markerSize}px`
              }}
              title={`Tìm xem đây là ai?`}
            >
              {/* Face Badge Content */}
              <div className={`w-full h-full rounded-full flex items-center justify-center relative overflow-hidden transition-all duration-200 ${
                isRevealed 
                  ? 'bg-transparent border border-white' 
                  : 'bg-brand-dark/95 backdrop-blur-sm border-2 border-brand-orange hover:bg-brand-dark/60'
              }`}>
                {isRevealed ? (
                  /* Revealed face: Render stylized avatar */
                  <div className="w-full h-full">
                    {getAvatarSvg(classmate)}
                  </div>
                ) : (
                  /* Blurred/Covered Face Placeholder */
                  <span 
                    className="font-bold text-brand-orange font-mono tracking-tighter"
                    style={{ fontSize: `${markerSize * 0.45}px` }}
                  >
                    ?
                  </span>
                )}

                {/* Retro yellow camera focusing target frame displayed on hover */}
                <span className="absolute inset-0 border-2 border-transparent group-hover:border-brand-orange rounded-full scale-110 transition-colors pointer-events-none" />
              </div>

              {/* Quick Tooltip label for revealed people on hover */}
              {isRevealed && (
                <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 bg-brand-dark/90 text-white text-[9px] px-1.5 py-0.5 rounded font-medium shadow whitespace-nowrap pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
                  {classmate.name}
                </span>
              )}
            </button>
          );
        })}

      </div>
    );
  };

  // Filtered Classmates for Guessing Game side navigation / directory list
  const filteredClassmates = classmatesList.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          c.nickname.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          c.role.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesGender = genderFilter === 'all' || c.gender === genderFilter;
    return matchesSearch && matchesGender;
  });

  return (
    <div className="min-h-screen bg-brand-bg text-brand-dark font-sans selection:bg-brand-orange selection:text-white pb-12 relative overflow-hidden">
      
      {/* Dynamic Background Accents */}
      <div className="absolute top-0 left-0 w-full h-[600px] bg-gradient-to-b from-brand-cream/60 via-brand-bg/20 to-transparent pointer-events-none -z-10" />
      <div className="absolute top-[20%] -left-48 w-96 h-96 bg-brand-cream/30 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-[50%] -right-48 w-96 h-96 bg-brand-cream-dark/20 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Top Header Bar */}
      <header id="header-bar" className="w-full bg-brand-bg/90 backdrop-blur-md sticky top-0 z-40 border-b-2 border-brand-dark transition-all">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-brand-green text-white p-2.5 rounded-xl border-2 border-brand-dark shadow-[3px_3px_0px_0px_rgba(26,26,26,1)]">
              <Sparkles className="w-5.5 h-5.5 animate-pulse" />
            </div>
            <div>
              <h1 className="text-xl font-display font-extrabold text-brand-dark tracking-tight">KỶ NIỆM 12C8 HÀM RỒNG</h1>
              <p className="text-[10px] text-brand-orange font-mono font-bold tracking-widest uppercase">Lớp 10A8 - 11B8 - 12C8 • NIÊN KHÓA 2008 - 2011</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Quick Stats in Header */}
            <div className="hidden sm:flex items-center gap-3 text-xs bg-brand-cream border-2 border-brand-dark px-3 py-1.5 rounded-xl font-mono shadow-[2px_2px_0px_0px_rgba(26,26,26,1)]">
              <span className="flex items-center gap-1 text-brand-dark">
                <Gift className="w-3.5 h-3.5 text-brand-orange" /> Quà: <b>{totalCorrectGifts}/{GIFTS.length}</b>
              </span>
              <span className="h-3 w-px bg-brand-dark/20" />
              <span className="flex items-center gap-1 text-brand-dark">
                <Users className="w-3.5 h-3.5 text-brand-green" /> Sĩ số: <b>50</b>
              </span>
              <span className="h-3 w-px bg-brand-dark/20" />
              <span className="flex items-center gap-1 text-brand-dark">
                <Camera className="w-3.5 h-3.5 text-brand-orange" /> Lật ảnh: <b>{totalRevealedPeople}/40</b>
              </span>
            </div>

            {/* Fun Sound Switch (Synthesizer enabled) */}
            <button 
              id="sound-toggle"
              onClick={() => {
                const nextVal = !soundEnabled;
                setSoundEnabled(nextVal);
                if (nextVal) {
                  SoundEffects.playSchoolBell();
                } else {
                  SoundEffects.playHush();
                }
              }}
              className={`px-3 py-1.5 rounded-xl border-2 border-brand-dark text-xs font-bold transition-all duration-200 cursor-pointer shadow-[2px_2px_0px_0px_rgba(26,26,26,1)] active:translate-y-0.5 active:shadow-[1px_1px_0px_0px_rgba(26,26,26,1)] ${
                soundEnabled 
                  ? 'bg-brand-green text-white hover:bg-brand-green/90' 
                  : 'bg-brand-cream text-brand-dark hover:bg-brand-cream-dark'
              }`}
              title="Bật/Tắt hiệu ứng tiếng ồn ào học đường"
            >
              📣 {soundEnabled ? 'LỚP HỌC: ỒN ÀO' : 'LỚP HỌC: LẶNG IM'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-6xl mx-auto px-4 mt-6">

        {/* View Switcher Container */}
        <AnimatePresence mode="wait">
          
          {/* 1. HOME VIEW */}
          {view === 'home' && (
            <div className="relative">

              <motion.div
                key="home-view"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="scroll-smooth pr-1 md:pr-0 space-y-12"
              >
                {/* Hero Banner Section */}
                <section id="hero-banner" className="min-h-[calc(100vh-150px)] flex flex-col justify-center items-center text-center max-w-4xl mx-auto space-y-6 py-8 relative">
                  
                  {/* Floating Red Hearts as in the user's screenshot */}
                  <div className="absolute inset-0 overflow-hidden pointer-events-none -z-5">
                    {/* Heart 1 */}
                    <div className="absolute top-[10%] left-[15%] text-rose-500 opacity-65 animate-bounce" style={{ animationDuration: '3s' }}>
                      <Heart className="w-6 h-6 fill-rose-500" />
                    </div>
                    {/* Heart 2 */}
                    <div className="absolute top-[5%] right-[20%] text-rose-500 opacity-70 animate-pulse" style={{ animationDuration: '4s' }}>
                      <Heart className="w-7 h-7 fill-rose-500" />
                    </div>
                    {/* Heart 3 */}
                    <div className="absolute top-[40%] left-[5%] text-rose-500 opacity-45 rotate-12" style={{ animation: 'bounce 2.5s infinite ease-in-out' }}>
                      <Heart className="w-5 h-5 fill-rose-500" />
                    </div>
                    {/* Heart 4 */}
                    <div className="absolute top-[30%] right-[8%] text-rose-500 opacity-60 -rotate-12" style={{ animation: 'pulse 3.5s infinite ease-in-out' }}>
                      <Heart className="w-6 h-6 fill-rose-500" />
                    </div>
                    {/* Heart 5 */}
                    <div className="absolute bottom-[20%] left-[12%] text-rose-500 opacity-55 rotate-45">
                      <Heart className="w-5.5 h-5.5 fill-rose-500" />
                    </div>
                    {/* Heart 6 */}
                    <div className="absolute bottom-[10%] right-[15%] text-rose-500 opacity-65 -rotate-45">
                      <Heart className="w-6.5 h-6.5 fill-rose-500" />
                    </div>
                  </div>

                  {/* Anniversary logo matching screenshot perfectly */}
                  <div className="flex items-center justify-center gap-4 border-b border-brand-dark/10 pb-5 max-w-lg w-full">
                    {/* Circular badge "15" */}
                    <div className="w-14 h-14 rounded-full bg-[#8B3E0A] flex items-center justify-center border-2 border-brand-dark shadow-[3px_3px_0px_0px_rgba(26,26,26,1)] shrink-0 select-none">
                      <span className="text-white text-2xl font-serif font-black">15</span>
                    </div>
                    
                    {/* Header text group */}
                    <div className="text-left">
                      <div className="text-3xl sm:text-4xl font-serif font-black text-brand-dark tracking-tight leading-none">
                        2008 - 2011
                      </div>
                      <div className="text-xs sm:text-sm font-bold text-brand-dark/60 tracking-wider uppercase mt-1">
                        Kỷ niệm 15 năm ra trường
                      </div>
                    </div>
                  </div>

                  {/* Beautiful beige/cream capsule pill for class/school info */}
                  <div className="bg-[#fcf8f2] border-2 border-[#e6dfd5] hover:border-brand-dark text-brand-dark px-5 py-3 rounded-full inline-flex items-center gap-2.5 text-xs sm:text-sm font-bold shadow-[2px_2px_0px_0px_rgba(230,223,213,0.5)] transition-all max-w-full select-none">
                    <Bookmark className="w-4.5 h-4.5 text-brand-orange fill-brand-orange/10 shrink-0" />
                    <span>Hội Khóa Niên Khóa 2008 - 2011 • Lớp 10A8 - 11B8 - 12C8 THPT Hàm Rồng</span>
                  </div>

                  <h2 className="text-3xl md:text-5xl font-display font-black text-brand-dark tracking-tight leading-tight max-w-3xl pt-2">
                    Minigame Họp Lớp <span className="text-brand-orange underline decoration-brand-green decoration-4 underline-offset-4 font-serif italic">12C8 Thân Yêu</span>
                  </h2>
                  <p className="text-base text-brand-dark/80 max-w-2xl mx-auto leading-relaxed">
                    Cùng nhau khui những hộp quà bí mật đầy ắp kỷ niệm dở khóc dở cười thời áo trắng, ôn lại những tháng ngày quậy phá tinh nghịch bên thầy cô và bạn bè niên khóa 2008 - 2011 trường Hàm Rồng!
                  </p>
                  <div className="flex flex-wrap justify-center gap-4 pt-2 relative z-10">
                    <div className="bg-white px-4 py-2 rounded-xl border-2 border-brand-dark shadow-[3px_3px_0px_0px_rgba(26,26,26,1)] flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-brand-orange animate-ping" />
                      <span className="text-xs font-bold text-brand-dark font-mono">TRÒ CHƠI ĐANG DIỄN RA</span>
                    </div>
                    <a href="#gifts-grid-section" className="bg-brand-cream hover:bg-brand-cream-dark text-brand-dark px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 border-2 border-brand-dark shadow-[3px_3px_0px_0px_rgba(26,26,26,1)] hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0px_0px_rgba(26,26,26,1)] cursor-pointer">
                      <Gift className="w-4 h-4 text-brand-orange" /> KHUI 9 Ô QUÀ BÍ MẬT
                    </a>
                  </div>

                  <div className="pt-8 flex flex-col items-center gap-1 text-brand-dark/40 font-mono text-[10px] animate-bounce select-none pointer-events-none">
                    <span>Cuộn chuột xuống dưới để xem 9 ô quà</span>
                    <ChevronDown className="w-5 h-5 text-brand-orange" />
                  </div>
                </section>

                {/* Main Content: 9 Gift Boxes Grid */}
                <section id="gifts-grid-section" className="min-h-[calc(100vh-150px)] flex flex-col justify-center space-y-6 py-4">
                  <div className="flex items-center justify-between border-b-2 border-brand-dark pb-3">
                    <div className="flex items-center gap-2">
                      <Gift className="w-6 h-6 text-brand-orange animate-bounce" />
                      <h3 className="text-2xl font-serif font-black text-brand-dark">{GIFTS.length} Ô Quà Bí Mật 🎁</h3>
                    </div>
                    <span className="text-xs text-brand-orange font-mono font-semibold hidden sm:inline-block">★ Bấm vào ô quà bất kỳ để khám phá thử thách</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {GIFTS.map((gift, index) => {
                      const status = openedGifts[gift.id];
                      const IconComponent = IconMap[gift.icon] || Gift;
                      
                      // Slightly tilt each card alternately to make it look like a hand-pasted photo/scrapbook sticker!
                      const tiltRotation = (index % 2 === 0 ? 0.8 : -0.8) * (1 + (index % 3) * 0.4);
                      
                      return (
                        <motion.div
                          key={gift.id}
                          id={`gift-box-${gift.id}`}
                          whileHover={{ scale: 1.025, y: -3 }}
                          whileTap={{ scale: 0.97, y: 1 }}
                          transition={{ duration: 0.2 }}
                          style={{ transform: `rotate(${tiltRotation}deg)` }}
                          className={`cursor-pointer rounded-2xl p-6 transition-all border-2 border-brand-dark relative overflow-hidden ${
                            status?.correct
                              ? 'bg-emerald-50/80 shadow-[4px_4px_0px_0px_rgba(26,26,26,1)] hover:shadow-[6px_6px_0px_0px_rgba(26,26,26,1)]'
                              : status?.tried
                              ? 'bg-brand-cream/40 opacity-90 shadow-[2px_2px_0px_0px_rgba(26,26,26,1)]'
                              : 'bg-white shadow-[4px_4px_0px_0px_rgba(26,26,26,1)] hover:shadow-[6px_6px_0px_0px_rgba(26,26,26,1)]'
                          }`}
                          onClick={() => handleOpenGiftClick(gift)}
                        >
                          {/* Decorative Top Accent Tag */}
                          <div className="absolute top-0 right-0 w-16 h-16 pointer-events-none overflow-hidden">
                            <div className={`absolute transform rotate-45 text-center text-[9px] font-bold py-1 w-24 top-2 right-[-24px] uppercase tracking-wider border-b border-brand-dark ${
                              status?.correct 
                                ? 'bg-emerald-600 text-white' 
                                : status?.tried 
                                ? 'bg-brand-dark/40 text-brand-dark' 
                                : 'bg-brand-orange text-white'
                            }`}>
                              {status?.correct ? 'Thành công' : status?.tried ? 'Hết lượt' : 'Bí mật'}
                            </div>
                          </div>

                          {/* Gift Box Icon Visual */}
                          <div className="flex items-start justify-between">
                            <div className={`p-3.5 rounded-xl border-2 border-brand-dark ${
                              status?.correct
                                ? 'bg-emerald-100 text-emerald-800'
                                : status?.tried
                                ? 'bg-brand-cream text-brand-dark/40'
                                : 'bg-brand-cream text-brand-orange'
                            } transition-colors`}>
                              <IconComponent className="w-6.5 h-6.5" />
                            </div>
                            
                            {/* Top-Right Number Tag */}
                            <span className="text-4xl font-serif font-black text-brand-cream-dark font-mono">
                              {String(index + 1).padStart(2, '0')}
                            </span>
                          </div>

                          {/* Text and Status Details */}
                          <div className="mt-5 space-y-2">
                            <h4 className="text-lg font-serif font-black text-brand-dark hover:text-brand-orange transition-colors">
                              {gift.name}
                            </h4>
                            <p className="text-xs text-brand-dark/70 line-clamp-2 leading-relaxed">
                              {status?.correct 
                                ? `Phần thưởng: ${gift.reward}` 
                                : `Hộp quà bí ẩn chứa đựng kỷ niệm tuổi học trò tinh nghịch 12C8.`}
                            </p>
                          </div>

                          {/* Status Footer Ribbon */}
                          <div className="mt-5 pt-4 border-t-2 border-brand-dark/10 flex items-center justify-between">
                            {status?.correct ? (
                              <span className="text-[11px] font-bold text-emerald-800 flex items-center gap-1">
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Đã nhận thưởng
                              </span>
                            ) : status?.tried ? (
                              <span className="text-[11px] font-bold text-brand-dark/60 flex items-center gap-1">
                                <AlertCircle className="w-3.5 h-3.5 text-brand-orange" /> Trả lời sai (Xem MC)
                              </span>
                            ) : (
                              <span className="text-[11px] font-bold text-brand-orange flex items-center gap-1">
                                Nhấn nhận quà ★
                              </span>
                            )}
                            
                            <span className="text-[10px] text-brand-dark/40 font-mono font-semibold">
                              #Gift{gift.id}
                            </span>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>

                  <div className="pt-4 flex flex-col items-center gap-1 text-brand-dark/40 font-mono text-[10px] animate-bounce select-none pointer-events-none">
                    <span>Cuộn chuột xuống dưới cùng để mở Câu hỏi đặc biệt</span>
                    <ChevronDown className="w-5 h-5 text-brand-orange" />
                  </div>
                </section>

                {/* Special Reserve Photo Guess Section */}
                <section id="guess-section" className="min-h-[calc(100vh-150px)] flex flex-col justify-center bg-brand-green text-white rounded-3xl p-6 sm:p-10 border-2 border-brand-dark shadow-[6px_6px_0px_0px_rgba(26,26,26,1)] relative overflow-hidden">
                  {/* Visual Background Pattern for Dark Card */}
                  <div className="absolute top-0 right-0 w-80 h-80 bg-brand-cream/10 rounded-full blur-3xl pointer-events-none" />
                  <div className="absolute bottom-0 left-0 w-80 h-80 bg-brand-orange/10 rounded-full blur-3xl pointer-events-none" />

                  <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6">
                    <div className="inline-flex items-center gap-1.5 bg-brand-orange text-white text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider font-mono border border-brand-dark/20 shadow-[2px_2px_0px_0px_rgba(26,26,26,1)]">
                      <Award className="w-3.5 h-3.5" /> Phần Chơi Đặc Biệt Dự Phòng
                    </div>
                    
                    <div className="space-y-2">
                      <h3 className="text-2xl sm:text-3xl font-serif font-black text-white">
                        CÂU HỎI ĐẶC BIỆT: "ĐÂY LÀ AI?" 🤔
                      </h3>
                      <p className="text-brand-cream/80 text-sm sm:text-base font-sans">
                        Một bức ảnh chụp tập thể lớp 10A8 - 11B8 - 12C8 THPT Hàm Rồng trên bãi biển Sầm Sơn ngày 21/05/2011 huyền thoại. Gương mặt của 40 thành viên xuất hiện trong ảnh đã bị che mờ! Bạn có đủ tự tin chỉ ra ai là ai không?
                      </p>
                    </div>

                    {/* Retro Polaroid-style Preview Frame */}
                    <div className="relative mx-auto max-w-lg bg-white p-3 rounded-xl border-2 border-brand-dark shadow-[4px_4px_0px_0px_rgba(26,26,26,1)] transform -rotate-1 hover:rotate-0 transition-transform duration-300 cursor-pointer" onClick={() => setView('guess-game')}>
                      <div className="aspect-[16/9] w-full bg-slate-200 rounded-lg overflow-hidden relative group border border-brand-dark/10">
                        <img 
                          src="/src/assets/images/C8_SamSon.png" 
                          alt="12C8 Beach Reunion Preview" 
                          className="w-full h-full object-cover filter blur-sm scale-105 transition-transform duration-500 group-hover:scale-100"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-brand-dark/40 flex flex-col items-center justify-center text-white gap-2 transition-opacity duration-300">
                          <Users className="w-10 h-10 text-brand-orange animate-bounce" />
                          <span className="font-serif font-black text-sm tracking-widest uppercase">Nhấn để chơi ngay</span>
                          <span className="text-[10px] font-mono text-brand-cream-dark">Sĩ số: 50 lớp học (40 khuôn mặt trong ảnh)</span>
                        </div>
                      </div>
                      {/* Polaroid Handwritten Label */}
                      <div className="text-center pt-3 pb-1">
                        <p className="font-mono text-brand-dark font-bold text-xs sm:text-sm">Lớp 12C8 THPT Hàm Rồng • Sầm Sơn Beach - 21/05/2011</p>
                      </div>
                    </div>

                    <div className="pt-4">
                      <button 
                        id="start-guess-game-btn"
                        onClick={() => setView('guess-game')}
                        className="bg-brand-orange hover:bg-brand-orange/90 text-white font-serif font-black px-8 py-4 rounded-xl border-2 border-brand-dark shadow-[4px_4px_0px_0px_rgba(26,26,26,1)] transition-all hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0px_0px_rgba(26,26,26,1)] cursor-pointer uppercase tracking-wider text-sm"
                      >
                        BẮT ĐẦU ĐOÁN THÀNH VIÊN LỚP 🚀
                      </button>
                    </div>
                  </div>
                </section>

                {/* Embedded Footer to render cleanly in the snap list */}
                <footer className="w-full text-center text-xs text-brand-dark/50 py-8 border-t-2 border-brand-dark/10">
                  <p className="font-mono font-bold text-brand-dark/70">© LỚP 10A8 - 11B8 - 12C8 NIÊN KHÓA 2008 - 2011 | THPT HÀM RỒNG</p>
                  <p className="font-sans font-medium">Phần mềm thiết kế đặc biệt phục vụ sự kiện họp lớp kỷ niệm ngày gặp lại.</p>
                </footer>
              </motion.div>
            </div>
          )}

          {/* 2. GIFT DETAIL VIEW */}
          {view === 'gift-detail' && selectedGift && (
            <motion.div
              key="gift-detail"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="max-w-3xl mx-auto space-y-6 pt-4"
            >
              {/* Back Nav Link */}
              <button 
                id="back-to-home-from-gift"
                onClick={handleBackToHome}
                className="flex items-center gap-2 text-brand-dark hover:text-brand-orange font-bold text-sm transition-colors py-2 font-serif cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" /> Quay lại xem {GIFTS.length} ô quà trang chủ
              </button>

              <div className="bg-white rounded-3xl border-2 border-brand-dark shadow-[6px_6px_0px_0px_rgba(26,26,26,1)] overflow-hidden">
                {/* Header Banner */}
                <div className="bg-gradient-to-r from-brand-green to-brand-green/90 border-b-2 border-brand-dark px-6 py-8 text-white relative">
                  <div className="absolute right-6 bottom-0 translate-y-1/3 opacity-10">
                    <Gift className="w-48 h-48" />
                  </div>
                  
                  <div className="space-y-2 relative z-10">
                    <span className="bg-brand-orange text-white text-[11px] font-bold px-3 py-1.5 rounded-full uppercase tracking-wider border border-brand-dark/20 shadow-[1px_1px_0px_0px_rgba(26,26,26,1)]">
                      Thách thức khui quà bí mật
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-serif font-black">{selectedGift.name}</h2>
                    <p className="text-brand-cream text-sm max-w-xl font-sans">{selectedGift.condition}</p>
                  </div>
                </div>

                {/* Content Area */}
                <div className="p-6 sm:p-8 space-y-6">
                  
                  {/* Always show Question and Options at the top */}
                  <div className="space-y-4">
                    {/* Question Container */}
                    <div className="space-y-3 bg-brand-cream/30 p-5 rounded-2xl border-2 border-brand-dark shadow-[3px_3px_0px_0px_rgba(26,26,26,1)]">
                      <span className="inline-block bg-brand-orange text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider font-mono border border-brand-dark shadow-[1px_1px_0px_0px_rgba(26,26,26,1)]">
                        ★ CÂU HỎI KỶ NIỆM:
                      </span>
                      <h3 className="text-brand-dark font-serif font-black text-lg sm:text-xl leading-relaxed">
                        {selectedGift.question.questionText}
                      </h3>
                    </div>

                    {/* 4 Options Grid */}
                    <div className="grid grid-cols-1 gap-3.5 pt-1">
                      {selectedGift.question.options.map((option, idx) => {
                        const isSelected = selectedAnswerIndex === idx;
                        const isCorrectOption = idx === selectedGift.question.correctAnswerIndex;
                        
                        let btnStyle = 'border-brand-dark bg-white hover:bg-brand-cream text-brand-dark shadow-[2px_2px_0px_0px_rgba(26,26,26,1)] hover:-translate-y-0.5 active:scale-98 duration-100 active:shadow-[1px_1px_0px_0px_rgba(26,26,26,1)]';
                        
                        if (answerSubmitted) {
                          if (isCorrectOption) {
                            btnStyle = 'border-emerald-600 bg-emerald-50 text-emerald-900 font-bold';
                          } else if (isSelected) {
                            btnStyle = 'border-rose-600 bg-rose-50 text-rose-900 font-bold';
                          } else {
                            btnStyle = 'border-brand-dark/10 bg-slate-50 text-brand-dark/30 opacity-60 pointer-events-none';
                          }
                        } else if (isSelected) {
                          btnStyle = 'border-brand-orange bg-brand-cream text-brand-dark font-bold shadow-[2px_2px_0px_0px_rgba(212,106,67,1)] hover:-translate-y-0.5 active:scale-98 duration-100 active:shadow-[1px_1px_0px_0px_rgba(212,106,67,1)]';
                        }

                        return (
                          <button
                            key={idx}
                            onClick={() => handleSelectAnswer(idx)}
                            disabled={answerSubmitted}
                            className={`w-full text-left px-5 py-4 rounded-xl border-2 transition-all duration-150 flex items-center justify-between text-sm sm:text-base cursor-pointer ${btnStyle}`}
                          >
                            <div className="flex items-center gap-3">
                              <span className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border ${
                                isSelected 
                                  ? 'bg-brand-orange border-brand-dark text-white' 
                                  : 'bg-brand-cream border-brand-dark/20 text-brand-dark'
                              }`}>
                                {String.fromCharCode(65 + idx)}
                              </span>
                              <span>{option}</span>
                            </div>
                            
                            {/* Option Checkmarks after submit */}
                            {answerSubmitted && isCorrectOption && (
                              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                            )}
                            {answerSubmitted && isSelected && !isCorrectOption && (
                              <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {/* Hint for unanswered questions */}
                    {!answerSubmitted && selectedGift.question.hint && (
                      <p className="text-xs text-brand-dark/80 bg-brand-cream/50 p-3.5 rounded-xl border-2 border-brand-dark italic">
                        💡 Gợi ý của MC: {selectedGift.question.hint}
                      </p>
                    )}

                    {/* Unsubmitted Submit Button */}
                    {!answerSubmitted && (
                      <div className="flex justify-end pt-2">
                        <button
                          id="submit-answer-btn"
                          onClick={handleSubmitAnswer}
                          disabled={selectedAnswerIndex === null}
                          className={`font-serif font-black px-8 py-3.5 rounded-xl border-2 transition-all cursor-pointer shadow-[3px_3px_0px_0px_rgba(26,26,26,1)] ${
                            selectedAnswerIndex !== null
                              ? 'bg-brand-orange hover:bg-brand-orange/90 text-white border-brand-dark hover:-translate-y-0.5 active:scale-95 duration-100 active:shadow-[1px_1px_0px_0px_rgba(26,26,26,1)]'
                              : 'bg-brand-cream text-brand-dark/30 border-brand-dark/20 cursor-not-allowed shadow-none'
                          }`}
                        >
                          XÁC NHẬN ĐÁP ÁN 🚀
                        </button>
                      </div>
                    )}
                  </div>

                  {/* General Rule Notice before answering */}
                  {!answerSubmitted && (
                    <div className="bg-white border-2 border-brand-dark rounded-xl p-4 text-xs text-brand-dark/80 font-sans leading-relaxed shadow-[3px_3px_0px_0px_rgba(26,26,26,1)]">
                      💡 <b>Quy định trò chơi:</b> Trả lời đúng câu hỏi kỷ niệm để mở khóa cơ hội nhận Phần Quà hoặc thử tài với Thử Thách. Nếu trả lời sai, bạn học sẽ phải thực hiện Hình Phạt vui nhộn từ MC họp lớp!
                    </div>
                  )}

                  {/* Results & Choices layout shown below the question upon answering */}
                  {answerSubmitted && (
                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-6 pt-6 border-t-2 border-brand-dark/10"
                    >
                      {isCorrect ? (
                        /* Correct Answer flow: Show congrats and only the reward block */
                        <div className="space-y-6">
                          {/* Success Banner */}
                          <div className="bg-emerald-50 border-2 border-brand-dark text-emerald-900 p-5 rounded-2xl flex flex-col sm:flex-row items-start gap-4 shadow-[4px_4px_0px_0px_rgba(26,26,26,1)]">
                            <div className="bg-emerald-600 text-white p-2.5 rounded-xl border-2 border-brand-dark shadow-[2px_2px_0px_0px_rgba(26,26,26,1)]">
                              <Sparkle className="w-6 h-6 animate-spin" />
                            </div>
                            <div className="space-y-2 w-full">
                              <h4 className="font-serif font-black text-base text-emerald-900">XUẤT SẮC! BẠN ĐÃ TRẢ LỜI ĐÚNG! 🎉</h4>
                              <p className="text-sm text-emerald-800 leading-relaxed font-sans">
                                Chúc mừng bạn đã trả lời chính xác câu hỏi kỷ niệm! Bạn đã xuất sắc mở khóa <b>Phần quà bất ngờ</b> dưới đây! 👇
                              </p>
                            </div>
                          </div>

                          {/* Reward Block (Only one block shown) */}
                          <div className="max-w-xl mx-auto w-full">
                            <motion.div 
                              whileHover={{ scale: 1.01, y: -1 }}
                              className="border-2 border-brand-dark rounded-2xl p-6 space-y-4 shadow-[4px_4px_0px_0px_rgba(26,26,26,1)] flex flex-col justify-between transition-all duration-300 relative bg-emerald-50/50"
                            >
                              <div className="absolute top-3 right-3 bg-brand-orange text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider font-mono border border-brand-dark shadow-[1px_1px_0px_0px_rgba(26,26,26,1)] animate-bounce">
                                PHẦN QUÀ CỦA BẠN 🎁
                              </div>
                              <div>
                                <span className="text-emerald-800 text-xs font-bold font-mono tracking-wider uppercase flex items-center gap-1.5">
                                  🎁 Phần quà đặc biệt
                                </span>
                                <p className="text-brand-dark font-serif font-black text-lg sm:text-2xl mt-2 leading-snug">
                                  {selectedGift.reward}
                                </p>
                                <div className="mt-3.5 pt-3.5 border-t border-emerald-500/10">
                                  <p className="text-xs sm:text-sm text-brand-dark/80 font-medium leading-relaxed">
                                    🎁 <b>Phần thưởng:</b> Chọn bất kì một người lên sân khấu, người đó sẽ tặng 1 phần thưởng bất ngờ cho bạn!
                                  </p>
                                </div>
                              </div>
                              <span className="text-[10px] text-emerald-700 font-bold font-mono mt-3 block uppercase tracking-wider">
                                ★ CHÚC MỪNG BẠN HỌC ĐÃ CHIẾN THẮNG
                              </span>
                            </motion.div>
                          </div>

                          <motion.div 
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="bg-brand-cream border-2 border-brand-dark rounded-2xl p-4 text-xs sm:text-sm text-brand-dark/90 font-sans leading-relaxed shadow-[3px_3px_0px_0px_rgba(26,26,26,1)]"
                          >
                            💡 <b>Quyết định:</b> Bạn nhận được <b>🎁 PHẦN QUÀ: {selectedGift.reward}</b>. Hãy chọn một người bất kỳ lên sân khấu để tặng bạn một phần quà bất ngờ, thông báo cho MC và cả lớp cùng chung vui nhé! 🎉
                          </motion.div>
                        </div>
                      ) : (
                        /* Incorrect Answer flow: Show failure and Penalty block */
                        <div className="space-y-6">
                          {/* Failure Banner */}
                          <div className="bg-rose-50 border-2 border-brand-dark text-rose-900 p-5 rounded-2xl flex flex-col sm:flex-row items-start gap-4 shadow-[4px_4px_0px_0px_rgba(26,26,26,1)]">
                            <div className="bg-rose-600 text-white p-2.5 rounded-xl border-2 border-brand-dark shadow-[2px_2px_0px_0px_rgba(26,26,26,1)]">
                              <XCircle className="w-6 h-6 animate-pulse" />
                            </div>
                            <div className="space-y-2 w-full">
                              <h4 className="font-serif font-black text-base text-rose-900">RẤT TIẾC, CHƯA CHÍNH XÁC RỒI! 😢</h4>
                              <p className="text-sm text-rose-800 leading-relaxed font-sans">
                                Ôi không, câu trả lời này chưa đúng rồi bạn học cũ ơi! Bạn phải vui vẻ chịu <b>Hình Phạt bắt buộc</b> của ô quà này dưới đây. 👇
                              </p>
                            </div>
                          </div>

                          {/* Penalty Block */}
                          <div className="bg-rose-50 border-2 border-brand-dark rounded-2xl p-5 space-y-4 shadow-[4px_4px_0px_0px_rgba(26,26,26,1)] transition-all duration-300 relative">
                            <div className="absolute top-3 right-3 bg-rose-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider font-mono border border-brand-dark shadow-[1px_1px_0px_0px_rgba(26,26,26,1)]">
                              BẮT BUỘC HÌNH PHẠT ⚡
                            </div>
                            
                            <div>
                              <span className="text-rose-800 text-xs font-bold font-mono tracking-wider uppercase flex items-center gap-1.5 mb-1">
                                ⚡ Thể lệ chịu phạt
                              </span>
                              
                              {selectedPenaltyIndex === null ? (
                                <div className="mt-2 space-y-3">
                                  <p className="text-brand-dark font-sans font-bold text-sm leading-relaxed">
                                    Bạn chưa chọn hình phạt. Vui lòng bấm vào nút dưới đây để lựa chọn 1 trong các hình phạt hài hước hoặc nộp phạt vào quỹ lớp để xin THA!
                                  </p>
                                  <button
                                    onClick={() => {
                                      if (soundEnabled) SoundEffects.playClick();
                                      setShowPenaltyModal(true);
                                    }}
                                    className="w-full bg-rose-600 hover:bg-rose-700 text-white border-2 border-brand-dark py-3 px-4 rounded-xl text-xs sm:text-sm font-black shadow-[3px_3px_0px_0px_rgba(26,26,26,1)] active:translate-y-0.5 active:shadow-[1px_1px_0px_0px_rgba(26,26,26,1)] transition-all cursor-pointer flex items-center justify-center gap-2 animate-pulse"
                                  >
                                    <Flame className="w-4 h-4" /> CHỌN HÌNH PHẠT HOẶC XIN THA ⚡
                                  </button>
                                </div>
                              ) : selectedPenaltyIndex === -1 ? (
                                <div className="mt-2 space-y-3">
                                  <div className="bg-amber-100 border-2 border-amber-600/30 rounded-xl p-3.5 flex items-start gap-3 shadow-[1px_1px_0px_0px_rgba(217,119,6,0.2)]">
                                    <span className="text-2xl shrink-0">💸</span>
                                    <div>
                                      <h5 className="font-serif font-black text-amber-950 text-sm">BẠN ĐÃ CHỌN XIN THA & ĐÓNG QUỸ</h5>
                                      <p className="text-xs text-amber-900/80 font-medium mt-1">
                                        Hãy dõng dạc hô to <b>"THA"</b> trước lớp và quét mã QR đóng góp <b>200.000đ</b> ủng hộ quỹ chung Hàm Rồng.
                                      </p>
                                    </div>
                                  </div>
                                  
                                  <div className="flex flex-wrap gap-2 pt-1">
                                    <button
                                      onClick={() => {
                                        if (soundEnabled) SoundEffects.playClick();
                                        setShowPenaltyModal(true);
                                      }}
                                      className="flex-1 min-w-[120px] bg-white hover:bg-rose-50 text-rose-800 border-2 border-brand-dark py-2 rounded-xl text-xs font-bold shadow-[2px_2px_0px_0px_rgba(26,26,26,1)] active:translate-y-0.5 active:shadow-[1px_1px_0px_0px_rgba(26,26,26,1)] cursor-pointer flex items-center justify-center gap-1"
                                    >
                                      Thay đổi lựa chọn 🔄
                                    </button>
                                    <button
                                      onClick={() => {
                                        if (soundEnabled) SoundEffects.playClick();
                                        setShowQrPanel(!showQrPanel);
                                      }}
                                      className="flex-1 min-w-[120px] bg-amber-500 hover:bg-amber-600 text-white border-2 border-brand-dark py-2 rounded-xl text-xs font-bold shadow-[2px_2px_0px_0px_rgba(26,26,26,1)] active:translate-y-0.5 active:shadow-[1px_1px_0px_0px_rgba(26,26,26,1)] cursor-pointer flex items-center justify-center gap-1"
                                    >
                                      <QrCode className="w-3.5 h-3.5" /> {showQrPanel ? "Ẩn mã QR" : "Xem mã QR đóng quỹ"}
                                    </button>
                                  </div>

                                  {showQrPanel && (
                                    <motion.div 
                                      initial={{ opacity: 0, height: 0 }}
                                      animate={{ opacity: 1, height: 'auto' }}
                                      className="bg-white border-2 border-brand-dark p-4 rounded-xl flex flex-col items-center gap-3 shadow-[2px_2px_0px_0px_rgba(26,26,26,1)] overflow-hidden"
                                    >
                                      <p className="text-[9px] font-mono font-bold text-brand-dark/60 uppercase tracking-wider text-center">
                                        QUÉT VIETQR ĐỂ ĐÓNG QUỸ (200.000đ)
                                      </p>
                                      <img 
                                        src="https://img.vietqr.io/image/cake-42328502-compact2.png?amount=200000&addInfo=THA&accountName=QUY%20CHUNG%20C%20HAMRONG%20CUA%20NGUYEN%20TRONG%20HUYNH" 
                                        alt="VietQR CAKE VPBank 42328502" 
                                        className="w-40 h-40 border-2 border-brand-dark/10 rounded-lg shadow-sm"
                                        referrerPolicy="no-referrer"
                                      />
                                      <div className="text-left font-sans space-y-1 bg-brand-cream/50 p-2.5 rounded-lg border border-brand-dark/10 w-full text-[11px]">
                                        <p className="text-brand-dark"><b>Ngân hàng:</b> <span className="font-mono text-brand-orange font-bold">CAKE by VPBank</span></p>
                                        <p className="text-brand-dark"><b>Chủ tài khoản:</b> <span className="font-extrabold text-[10px]">QUY CHUNG C HAMRONG CUA NGUYEN TRONG HUYNH</span></p>
                                        <p className="text-brand-dark"><b>Số tài khoản:</b> <span className="font-mono text-brand-green font-bold">42328502</span></p>
                                        <p className="text-brand-dark"><b>Số tiền:</b> <span className="font-extrabold text-rose-700">200.000đ</span></p>
                                        <p className="text-brand-dark"><b>Nội dung:</b> <span className="bg-brand-orange/20 text-brand-orange px-1.5 py-0.5 rounded font-mono font-bold">THA</span></p>
                                      </div>
                                    </motion.div>
                                  )}
                                </div>
                              ) : (
                                <div className="mt-2 space-y-3">
                                  <div className="bg-rose-100 border-2 border-rose-300 rounded-xl p-3.5 flex items-start gap-3 shadow-[1px_1px_0px_0px_rgba(244,63,94,0.1)]">
                                    <span className="text-2xl shrink-0">🔥</span>
                                    <div>
                                      <h5 className="font-serif font-black text-rose-950 text-sm">BẠN ĐÃ CHỌN HÌNH PHẠT:</h5>
                                      <p className="text-sm text-brand-dark font-extrabold mt-1.5 leading-relaxed font-sans">
                                        {PENALTIES[selectedPenaltyIndex]}
                                      </p>
                                    </div>
                                  </div>
                                  
                                  <button
                                    onClick={() => {
                                      if (soundEnabled) SoundEffects.playClick();
                                      setShowPenaltyModal(true);
                                    }}
                                    className="w-full bg-white hover:bg-rose-50 text-rose-800 border-2 border-brand-dark py-2.5 rounded-xl text-xs font-bold shadow-[2px_2px_0px_0px_rgba(26,26,26,1)] active:translate-y-0.5 active:shadow-[1px_1px_0px_0px_rgba(26,26,26,1)] cursor-pointer flex items-center justify-center gap-1.5"
                                  >
                                    Thay đổi hình phạt khác 🔄
                                  </button>
                                </div>
                              )}
                            </div>
                            <span className="text-[10px] text-rose-700 font-bold font-mono mt-1 block uppercase tracking-wider">★ THỰC HIỆN VUI VẺ TRƯỚC LỚP</span>
                          </div>

                          <div className="bg-brand-cream border-2 border-brand-dark rounded-xl p-4 text-xs text-brand-dark/90 font-sans leading-relaxed shadow-[3px_3px_0px_0px_rgba(26,26,26,1)]">
                            💡 <b>Quy định:</b> Hãy tự tin thực hiện hình phạt của mình một cách hài hước trước sự chứng kiến và cổ vũ nhiệt tình của tập thể lớp nhé!
                          </div>
                        </div>
                      )}

                      {/* Control buttons inside answered flow */}
                      <div className="flex flex-wrap gap-3.5 pt-4 border-t-2 border-brand-dark/10">
                        {!isCorrect && (
                          <button
                            onClick={handleResetGift}
                            className="border-2 border-brand-dark bg-white hover:bg-brand-cream text-brand-dark px-5 py-3 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer shadow-[2px_2px_0px_0px_rgba(26,26,26,1)] active:scale-95 duration-100 active:shadow-[1px_1px_0px_0px_rgba(26,26,26,1)] flex items-center gap-1.5"
                          >
                            Thử trả lời lại câu hỏi 🔄
                          </button>
                        )}
                        <button
                          onClick={handleBackToHome}
                          className="bg-brand-green hover:bg-brand-green/90 text-white border-2 border-brand-dark px-5 py-3 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer shadow-[2px_2px_0px_0px_rgba(26,26,26,1)] active:scale-95 duration-100 active:shadow-[1px_1px_0px_0px_rgba(26,26,26,1)] flex items-center gap-1.5 ml-auto"
                        >
                          Quay lại danh sách {GIFTS.length} ô quà <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
                  )}

                </div>
              </div>
            </motion.div>
          )}

          {/* 3. GUESS GAME VIEW */}
          {view === 'guess-game' && (
            <motion.div
              key="guess-game"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6 pt-2"
            >
              {/* Fullscreen Overlay */}
              {isFullscreen && (
                <div className="fixed inset-0 z-50 bg-slate-950/98 backdrop-blur-md p-4 md:p-8 flex flex-col justify-center items-center gap-4 overflow-auto animate-fade-in">
                  {/* Fullscreen Header */}
                  <div className="w-full max-w-5xl flex items-center justify-between text-white border-b border-white/10 pb-3 mb-1">
                    <div className="flex items-center gap-3">
                      <Camera className="w-4 h-4 text-brand-orange animate-pulse" />
                      <span className="font-serif font-black text-sm sm:text-lg tracking-tight text-white/90">
                        CÂU HỎI ĐẶC BIỆT: "ĐÂY LÀ AI?" (TOÀN MÀN HÌNH) 🔍
                      </span>
                      <span className="text-xs bg-brand-green text-white font-bold px-2.5 py-0.5 rounded-full hidden md:inline">
                        {totalRevealedPeople} / 40 bạn học trong ảnh
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setIsFullscreen(false)}
                      className="bg-rose-500 hover:bg-rose-600 text-white font-bold text-xs px-4 py-2 rounded-xl border-2 border-brand-dark shadow-[2px_2px_0px_0px_rgba(0,0,0,0.4)] cursor-pointer flex items-center gap-1.5 transition-all"
                    >
                      <Minimize2 className="w-4 h-4" /> THOÁT TOÀN MÀN HÌNH
                    </button>
                  </div>

                  {/* Main stage within 16:9 box */}
                  <div className="w-full max-w-5xl aspect-[16/9] relative bg-slate-900 rounded-2xl overflow-hidden border-2 border-white/20 shadow-2xl">
                    {renderBeachStage()}
                  </div>

                  {/* Optional selected classmate quick card under fullscreen */}
                  {selectedClassmate && (
                    <div className="bg-brand-cream border-2 border-brand-dark p-3.5 rounded-2xl max-w-2xl w-full flex items-center gap-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.4)] animate-slide-up text-brand-dark text-xs sm:text-sm">
                      <div className="w-12 h-12 rounded-full overflow-hidden border border-brand-dark shrink-0">
                        {getAvatarSvg(selectedClassmate)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-serif font-black text-sm sm:text-base flex items-center gap-2">
                          <span>{selectedClassmate.name}</span>
                          {selectedClassmate.nickname && <span className="text-brand-orange">({selectedClassmate.nickname})</span>}
                          <span className="text-[10px] bg-brand-dark/10 text-brand-dark px-2 py-0.5 rounded font-bold">{selectedClassmate.role}</span>
                        </div>
                        <p className="text-brand-dark/70 text-xs italic mt-1 truncate">"{selectedClassmate.memory}"</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedClassmate(null)}
                        className="text-brand-dark/50 hover:text-brand-dark font-serif font-bold text-lg p-1.5 cursor-pointer"
                      >
                        ×
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Back Link and title header */}
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b-2 border-brand-dark pb-4">
                <div className="space-y-1">
                  <button 
                    id="back-to-home-from-guess"
                    onClick={handleBackToHome}
                    className="flex items-center gap-1.5 text-brand-dark hover:text-brand-orange font-bold text-xs transition-colors py-1 font-serif cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" /> Quay lại Trang Chủ
                  </button>
                  <h2 className="text-2xl sm:text-3xl font-serif font-black text-brand-dark tracking-tight">
                    CÂU HỎI ĐẶC BIỆT: "ĐÂY LÀ AI?" 🤔
                  </h2>
                  <p className="text-xs sm:text-sm text-brand-dark/70 font-sans">
                    Bấm vào khuôn mặt bất kỳ trên ảnh bãi biển để khôi phục ký ức, phóng to gương mặt và xem tên, biệt danh của bạn học!
                  </p>
                </div>

                {/* Progress Circle stats */}
                <div className="bg-white border-2 border-brand-dark rounded-xl px-4 py-2.5 flex items-center gap-3 shadow-[3px_3px_0px_0px_rgba(26,26,26,1)] shrink-0">
                  <div className="bg-brand-cream text-brand-orange p-2 rounded-xl border border-brand-dark/10 shadow-[1px_1px_0px_0px_rgba(26,26,26,1)]">
                    <Users className="w-5 h-5 text-brand-green" />
                  </div>
                  <div>
                    <div className="text-[10px] text-brand-dark/40 font-mono font-bold uppercase">Đã lật mở</div>
                    <div className="text-sm font-black text-brand-dark font-serif">
                      {totalRevealedPeople} / 40 bạn học trong ảnh
                    </div>
                  </div>
                </div>
              </div>

              {/* Layout Grid: Map Visual left, Info detail and directory right */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Left side (8 cols): Interactive Image Frame */}
                <div className="lg:col-span-8 bg-white rounded-3xl p-4 sm:p-6 border-2 border-brand-dark shadow-[6px_6px_0px_0px_rgba(26,26,26,1)] space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs text-brand-orange bg-brand-cream px-3 py-1.5 rounded-full font-mono border border-brand-dark/10 shadow-[1px_1px_0px_0px_rgba(26,26,26,1)]">
                      <Camera className="w-3.5 h-3.5 text-brand-orange" />
                      <span>Sầm Sơn Beach, Thanh Hóa • 21/05/2011 16:00</span>
                    </div>
                    <span className="text-[10px] text-brand-dark/50 font-mono font-bold uppercase hidden sm:inline-block">Dùng chuột rê tìm khuôn mặt</span>
                  </div>

                  {/* Main Interactive Stage */}
                  {renderBeachStage()}

                  {/* Desktop Interactive Instructions */}
                  <div className="bg-brand-cream border-2 border-brand-dark rounded-xl p-3 flex items-center gap-3 text-xs text-brand-dark/80 shadow-[2px_2px_0px_0px_rgba(26,26,26,1)]">
                    <span className="bg-brand-orange text-white w-5 h-5 rounded-full flex items-center justify-center font-bold font-mono shrink-0">!</span>
                    <p>
                      Mẹo chơi: Bấm vào các dấu <b>hỏi chấm màu cam (?)</b> để lật mở danh tính bạn học cũ. Bạn có thể sử dụng bảng tra cứu bộ lọc bên tay phải để tìm kiếm dễ dàng hơn.
                    </p>
                  </div>

                  {/* Visual Coordinate Tuning Admin Panel */}
                  <div className="bg-white border-2 border-brand-dark rounded-2xl p-4 space-y-4 shadow-[4px_4px_0px_0px_rgba(26,26,26,1)]">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-brand-dark/10 pb-3">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">⚙️</span>
                        <div>
                          <h4 className="font-serif font-black text-brand-dark text-sm">BỘ CÔNG CỤ CÂN CHỈNH TỌA ĐỘ VÌ TRÍ & THÔNG TIN</h4>
                          <p className="text-[10px] text-brand-dark/50">Gán lại tọa độ (X%, Y%), tên và ảnh trực quan cho bạn học</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          if (adminMode) {
                            setAdminMode(false);
                            setEditingClassmateId(null);
                          } else {
                            setShowPasswordPrompt(true);
                            setPasswordInput('');
                            setPasswordError('');
                          }
                        }}
                        className={`px-3 py-1.5 rounded-xl border-2 border-brand-dark text-xs font-bold transition-all cursor-pointer shadow-[2px_2px_0px_0px_rgba(26,26,26,1)] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_rgba(26,26,26,1)] ${
                          adminMode 
                            ? 'bg-rose-500 text-white' 
                            : 'bg-brand-cream text-brand-dark hover:bg-brand-cream-dark/20'
                        }`}
                      >
                        {adminMode ? '🔴 TẮT CHỈNH SỬA' : '⚙️ BẬT CHỈNH SỬA'}
                      </button>
                    </div>

                    {adminMode && (
                      <div className="space-y-3.5 text-xs">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 bg-brand-cream/40 p-3 rounded-xl border border-brand-dark/10">
                          <div>
                            <label className="block font-bold mb-1 text-brand-dark">1. Chọn bạn học cần chỉnh:</label>
                            <select
                              value={editingClassmateId || ''}
                              onChange={(e) => {
                                const id = Number(e.target.value);
                                setEditingClassmateId(id);
                                const found = classmatesList.find(c => c.id === id);
                                if (found) setSelectedClassmate(found);
                              }}
                              className="w-full bg-white border-2 border-brand-dark rounded-lg p-2 font-medium text-xs text-brand-dark focus:outline-none focus:ring-1 focus:ring-brand-orange"
                            >
                              {classmatesList.filter(c => c.id <= 40).map(c => (
                                <option key={c.id} value={c.id}>
                                  ID {c.id}: {c.name} ({c.nickname}) [x: {c.x}%, y: {c.y}%]
                                </option>
                              ))}
                            </select>
                          </div>
                          <div>
                            <label className="block font-bold mb-1 text-brand-dark">2. Kích thước dấu hỏi (?):</label>
                            <div className="flex items-center gap-2.5 py-1">
                              <input
                                type="range"
                                min="14"
                                max="44"
                                step="1"
                                value={markerSize}
                                onChange={(e) => handleUpdateMarkerSize(Number(e.target.value))}
                                className="flex-1 accent-brand-orange cursor-pointer"
                              />
                              <span className="font-mono font-bold bg-white border border-brand-dark px-2 py-0.5 rounded text-xs shrink-0 select-none">{markerSize}px</span>
                            </div>
                            <p className="text-[10px] text-brand-dark/60">Kéo thanh trượt để điều chỉnh thu nhỏ hoặc phóng to các ô pin.</p>
                          </div>
                          <div>
                            <label className="block font-bold mb-1 text-brand-dark">3. Hướng dẫn chỉnh nhanh:</label>
                            <p className="text-brand-dark/80 text-[10px] sm:text-[11px] leading-relaxed">
                              - Chọn bạn học bên trái, sau đó <b>click chuột trực tiếp</b> lên mặt bạn đó trên ảnh bãi biển để gán tọa độ tức thì!
                            </p>
                          </div>
                        </div>

                        {editingClassmateId && (() => {
                          const currentEdit = classmatesList.find(c => c.id === editingClassmateId);
                          if (!currentEdit) return null;
                          return (
                            <div className="bg-brand-orange/5 border border-brand-orange/20 p-4 rounded-xl space-y-3">
                              <div className="flex items-center justify-between border-b border-brand-orange/10 pb-2">
                                <span className="font-bold text-brand-orange text-xs sm:text-sm">📝 CÂN CHỈNH THÔNG TIN: <b className="text-brand-dark">{currentEdit.name}</b></span>
                                <span className="text-[10px] bg-brand-orange/20 text-brand-orange font-bold px-2 py-0.5 rounded-full">ID {currentEdit.id}</span>
                              </div>
                              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                <div>
                                  <label className="block text-[10px] font-bold text-brand-dark/70 mb-1">Họ và Tên:</label>
                                  <input
                                    type="text"
                                    value={currentEdit.name}
                                    onChange={(e) => handleUpdateClassmateInfo(editingClassmateId, { name: e.target.value })}
                                    className="w-full border-2 border-brand-dark rounded px-2 py-1 text-xs"
                                    placeholder="Họ và Tên"
                                  />
                                </div>
                                <div>
                                  <label className="block text-[10px] font-bold text-brand-dark/70 mb-1">Biệt danh:</label>
                                  <input
                                    type="text"
                                    value={currentEdit.nickname || ''}
                                    onChange={(e) => handleUpdateClassmateInfo(editingClassmateId, { nickname: e.target.value })}
                                    className="w-full border-2 border-brand-dark rounded px-2 py-1 text-xs"
                                    placeholder="Biệt danh"
                                  />
                                </div>
                                <div>
                                  <label className="block text-[10px] font-bold text-brand-dark/70 mb-1">Đặc trưng / Chức vụ (mục dưới Biệt danh):</label>
                                  <input
                                    type="text"
                                    value={currentEdit.role || ''}
                                    onChange={(e) => handleUpdateClassmateInfo(editingClassmateId, { role: e.target.value })}
                                    className="w-full border-2 border-brand-dark rounded px-2 py-1 text-xs"
                                    placeholder="Ví dụ: Thần đồng thể thao..."
                                  />
                                </div>
                              </div>

                              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                <div className="md:col-span-2">
                                  <label className="block text-[10px] font-bold text-brand-dark/70 mb-1">Ký ức tinh nghịch 12C8:</label>
                                  <textarea
                                    value={currentEdit.memory || ''}
                                    onChange={(e) => handleUpdateClassmateInfo(editingClassmateId, { memory: e.target.value })}
                                    className="w-full border-2 border-brand-dark rounded px-2 py-1 text-xs h-[38px] resize-none"
                                    placeholder="Ghi lại kỷ niệm hoặc ký ức vui đùa..."
                                  />
                                </div>
                                <div>
                                  <label className="block text-[10px] font-bold text-brand-dark/70 mb-1">Đường dẫn ảnh khuôn mặt (Tùy chọn):</label>
                                  <input
                                    type="text"
                                    value={currentEdit.avatarUrl || ''}
                                    onChange={(e) => handleUpdateClassmateInfo(editingClassmateId, { avatarUrl: e.target.value })}
                                    className="w-full border-2 border-brand-dark rounded px-2 py-1 text-xs font-mono"
                                    placeholder="Ví dụ: /images/custom_1.jpg hoặc link"
                                  />
                                </div>
                              </div>
                              <div className="flex flex-wrap items-center gap-4 pt-1">
                                <div className="flex items-center gap-2">
                                  <span className="font-mono text-[10px] font-bold text-brand-dark/70">Tọa độ X (%):</span>
                                  <input
                                    type="number"
                                    step="0.1"
                                    min="0"
                                    max="100"
                                    value={currentEdit.x}
                                    onChange={(e) => handleUpdateCoord(editingClassmateId, Number(e.target.value), currentEdit.y)}
                                    className="w-18 border-2 border-brand-dark rounded px-1.5 py-0.5 font-mono text-xs text-center"
                                  />
                                </div>
                                <div className="flex items-center gap-2">
                                  <span className="font-mono text-[10px] font-bold text-brand-dark/70">Tọa độ Y (%):</span>
                                  <input
                                    type="number"
                                    step="0.1"
                                    min="0"
                                    max="100"
                                    value={currentEdit.y}
                                    onChange={(e) => handleUpdateCoord(editingClassmateId, currentEdit.x, Number(e.target.value))}
                                    className="w-18 border-2 border-brand-dark rounded px-1.5 py-0.5 font-mono text-xs text-center"
                                  />
                                </div>
                                <p className="text-[10px] text-brand-dark/40 italic flex-1 text-right">
                                  (Bạn cũng có thể click trực tiếp lên ảnh bãi biển để gán X và Y)
                                </p>
                              </div>
                            </div>
                          );
                        })()}

                        <div className="flex flex-wrap gap-2 pt-1 border-t border-brand-dark/10 pt-3">
                          <button
                            type="button"
                            onClick={handleCopyCode}
                            className="bg-brand-green hover:bg-brand-green/90 text-white border-2 border-brand-dark px-3 py-2 rounded-xl font-bold shadow-[2px_2px_0px_0px_rgba(26,26,26,1)] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_rgba(26,26,26,1)] cursor-pointer flex items-center gap-1 text-[11px]"
                          >
                            📋 SAO CHÉP MÃ LỚP MỚI
                          </button>
                          <button
                            type="button"
                            onClick={handleResetCoords}
                            className="bg-brand-cream hover:bg-brand-cream-dark/20 text-brand-dark border-2 border-brand-dark px-3 py-2 rounded-xl font-bold shadow-[2px_2px_0px_0px_rgba(26,26,26,1)] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_rgba(26,26,26,1)] cursor-pointer text-[11px]"
                          >
                            🔄 KHÔI PHỤC MẶC ĐỊNH
                          </button>
                        </div>
                        <p className="text-[10px] text-brand-dark/50 italic leading-snug">
                          * <b>Chú ý:</b> Khi chỉnh xong vị trí ưng ý, hãy bấm nút <b>"Sao chép mã lớp mới"</b> và dán đè thay thế mảng <code>CLASSMATES</code> trong tệp <code>/src/data.ts</code> để lưu vĩnh viễn trên server.
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right side (4 cols): Detailed zoomed profile & Classroom Directory */}
                <div className="lg:col-span-4 space-y-6">
                  
                  {/* Zoom-in Classmate Detail Card */}
                  <AnimatePresence mode="wait">
                    {selectedClassmate ? (
                      <motion.div
                        key={`profile-${selectedClassmate.id}`}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="bg-white rounded-3xl p-6 border-2 border-brand-dark shadow-[6px_6px_0px_0px_rgba(26,26,26,1)] text-center space-y-5 relative"
                      >
                        {/* Status absolute badge */}
                        <span className="absolute top-4 left-4 bg-emerald-50 border-2 border-emerald-600 text-emerald-800 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1 shadow-[1px_1px_0px_0px_rgba(16,185,129,0.3)]">
                          <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Đã Lật Mở
                        </span>

                        <button 
                          onClick={() => setSelectedClassmate(null)}
                          className="absolute top-4 right-4 text-brand-dark/60 hover:text-brand-dark font-mono text-xs cursor-pointer font-bold"
                          title="Ẩn chi tiết"
                        >
                          ✕ Đóng
                        </button>

                        {/* Large Zoomed-in Face Display */}
                        <div className="w-24 h-24 sm:w-28 sm:h-28 mx-auto rounded-full p-1 bg-gradient-to-tr from-brand-orange to-brand-green border-2 border-brand-dark shadow-md">
                          <div className="w-full h-full bg-white rounded-full overflow-hidden p-1">
                            {getAvatarSvg(selectedClassmate)}
                          </div>
                        </div>

                        {/* Text detail metadata */}
                        <div className="space-y-1">
                          <h4 className="text-xl font-serif font-black text-brand-dark flex items-center justify-center gap-1.5">
                            {selectedClassmate.name}
                          </h4>
                          <p className="text-brand-orange font-bold text-xs font-mono">
                            Biệt danh: "{selectedClassmate.nickname}"
                          </p>
                          <span className="inline-block bg-brand-cream text-brand-dark text-[11px] font-bold px-3 py-1.5 rounded-full border-2 border-brand-dark shadow-[1px_1px_0px_0px_rgba(26,26,26,1)]">
                            🎭 {selectedClassmate.role}
                          </span>
                        </div>

                        {/* Funny Memory Story Box */}
                        <div className="bg-brand-cream border-2 border-brand-dark rounded-xl p-4 text-left text-xs sm:text-sm space-y-2 relative shadow-[2px_2px_0px_0px_rgba(26,26,26,1)]">
                          <span className="text-[10px] font-bold text-brand-orange uppercase tracking-widest block font-mono">Ký ức tinh nghịch 12C8:</span>
                          <p className="text-brand-dark/90 leading-relaxed italic font-sans font-medium">
                            "{selectedClassmate.memory}"
                          </p>
                          <div className="absolute right-3 bottom-1.5 text-brand-dark/20 font-black text-4xl select-none font-serif">”</div>
                        </div>

                        {/* Nav Action buttons in modal */}
                        <div className="pt-2">
                          <button
                            onClick={() => setSelectedClassmate(null)}
                            className="bg-brand-green hover:bg-brand-green/90 text-white border-2 border-brand-dark w-full py-2.5 rounded-xl text-xs font-bold transition-all shadow-[2px_2px_0px_0px_rgba(26,26,26,1)] cursor-pointer hover:-translate-y-0.5 active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_rgba(26,26,26,1)]"
                          >
                            Quay lại xem toàn bộ danh sách 👥
                          </button>
                        </div>
                      </motion.div>
                    ) : (
                      /* Fallback waiting display when no classmate is selected */
                      <div className="bg-brand-dark text-brand-cream rounded-3xl p-8 border-2 border-brand-dark text-center space-y-4 shadow-[4px_4px_0px_0px_rgba(26,26,26,1)]">
                        <Users className="w-12 h-12 text-brand-orange mx-auto animate-bounce" />
                        <div className="space-y-1">
                          <h4 className="font-serif font-black text-white text-base">CHƯA CHỌN THÀNH VIÊN</h4>
                          <p className="text-brand-cream/80 text-xs leading-relaxed font-sans">
                            Hãy bấm trực tiếp vào một khuôn mặt có <b>dấu hỏi (?)</b> trên ảnh bãi biển hoặc chọn nhanh từ danh mục học sinh phía dưới để lật mở danh tính bí mật nhé!
                          </p>
                        </div>
                      </div>
                    )}
                  </AnimatePresence>

                  {/* Classroom Directory search container */}
                  <div className="bg-white rounded-3xl p-5 border-2 border-brand-dark shadow-[6px_6px_0px_0px_rgba(26,26,26,1)] space-y-4">
                    <h4 className="font-serif font-black text-brand-dark text-sm flex items-center gap-1.5 border-b-2 border-brand-dark/10 pb-2">
                      <Search className="w-4 h-4 text-brand-orange" />
                      Danh Sách Lớp ({filteredClassmates.length})
                    </h4>

                    {/* Inputs */}
                    <div className="space-y-2.5">
                      <div className="relative">
                        <input 
                          type="text" 
                          placeholder="Tìm tên, biệt danh, vai trò..." 
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="w-full pl-8 pr-3 py-2.5 bg-brand-cream border-2 border-brand-dark rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-brand-orange focus:bg-white transition-all text-brand-dark placeholder-brand-dark/40 font-mono shadow-inner"
                        />
                        <Search className="absolute left-2.5 top-3.5 w-3.5 h-3.5 text-brand-dark/40" />
                      </div>

                      {/* Gender quick tags */}
                      <div className="flex gap-1.5">
                        {['all', 'male', 'female'].map((g) => (
                          <button
                            key={g}
                            onClick={() => setGenderFilter(g as any)}
                            className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all border-2 cursor-pointer ${
                              genderFilter === g 
                                ? 'bg-brand-orange text-white border-brand-dark shadow-[1px_1px_0px_0px_rgba(26,26,26,1)]' 
                                : 'bg-brand-cream hover:bg-brand-cream/80 text-brand-dark/80 border-brand-dark/20 hover:border-brand-dark/40'
                            }`}
                          >
                            {g === 'all' ? 'Tất cả' : g === 'male' ? 'Nam' : 'Nữ'}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Compact Scroll list of classmates */}
                    <div className="max-h-56 overflow-y-auto space-y-2 pr-1 custom-scrollbar">
                      {filteredClassmates.map((classmate) => {
                        const isRevealed = revealedClassmates.includes(classmate.id);
                        const isSelected = selectedClassmate?.id === classmate.id;
                        
                        return (
                          <button
                            key={classmate.id}
                            onClick={() => handleClassmateClick(classmate)}
                            className={`w-full text-left px-3 py-2 rounded-xl text-xs flex items-center justify-between border-2 transition-all cursor-pointer ${
                              isSelected
                                ? 'bg-brand-cream border-brand-orange text-brand-dark font-bold shadow-[2px_2px_0px_0px_rgba(212,106,67,0.3)]'
                                : 'bg-brand-cream/30 hover:bg-brand-cream/80 border-brand-dark/10 text-brand-dark font-medium'
                            }`}
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              <span className="w-5 h-5 flex-shrink-0">
                                {getAvatarSvg(classmate)}
                              </span>
                              <span className="truncate">
                                {classmate.name} {classmate.nickname && `(${classmate.nickname})`}
                              </span>
                            </div>
                            
                            {isRevealed ? (
                              <span className="text-[9px] bg-emerald-100 border border-emerald-600 text-emerald-800 font-mono px-1.5 py-0.5 rounded-full font-bold shadow-[1px_1px_0px_0px_rgba(16,185,129,0.3)]">
                                Reveal
                              </span>
                            ) : (
                              <span className="text-[9px] bg-brand-orange/10 border border-brand-orange/50 text-brand-orange font-mono px-1.5 py-0.5 rounded-full font-bold">
                                Hidden
                              </span>
                            )}
                          </button>
                        );
                      })}

                      {filteredClassmates.length === 0 && (
                        <p className="text-center text-brand-dark/40 text-xs py-4 font-serif italic">Không tìm thấy thành viên nào</p>
                      )}
                    </div>

                  </div>

                </div>

              </div>
            </motion.div>
          )}

        </AnimatePresence>

      </main>

      {/* Footer Banner */}
      {view !== 'home' && (
        <footer id="footer-copyright" className="max-w-6xl mx-auto px-4 mt-16 border-t-2 border-brand-dark/15 pt-6 text-center text-xs text-brand-dark/60 space-y-2">
          <p className="font-mono font-bold text-brand-dark/80">© LỚP 12C8 NIÊN KHÓA 2008 - 2011 | THPT HUYỆN</p>
          <p className="font-sans font-medium">Phần mềm thiết kế đặc biệt phục vụ sự kiện họp lớp kỷ niệm ngày gặp lại.</p>
        </footer>
      )}

      {/* Interactive Penalty Selection Modal */}
      {showPenaltyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm overflow-y-auto">
          <div className="bg-brand-cream border-4 border-brand-dark rounded-3xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-[8px_8px_0px_0px_rgba(26,26,26,1)] space-y-5 relative my-8 animate-scale-up">
            
            {/* Header */}
            <div className="flex items-center gap-3 border-b-2 border-brand-dark pb-4">
              <div className="bg-rose-600 text-white p-2 rounded-xl border-2 border-brand-dark shadow-[2px_2px_0px_0px_rgba(26,26,26,1)]">
                <Flame className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <h3 className="font-serif font-black text-brand-dark text-lg sm:text-xl uppercase tracking-tight">
                  ⚡ CHỌN HÌNH PHẠT BẮT BUỘC ⚡
                </h3>
                <p className="text-[10px] sm:text-xs text-brand-dark/70 font-medium">
                  Rất tiếc vì trả lời chưa đúng! Hãy vui vẻ lựa chọn 1 hình phạt hoặc đóng quỹ lớp xin THA nhé!
                </p>
              </div>
            </div>

            {/* List of Penalties */}
            <div className="space-y-3">
              <p className="text-xs font-mono font-bold text-rose-800 uppercase tracking-wider">
                👉 LỰA CHỌN 1 TRONG CÁC HÌNH PHẠT DƯỚI ĐÂY:
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PENALTIES.map((penalty, index) => {
                  const isSelected = selectedPenaltyIndex === index;
                  return (
                    <button
                      key={index}
                      type="button"
                      onClick={() => {
                        if (soundEnabled) SoundEffects.playClick();
                        setSelectedPenaltyIndex(index);
                      }}
                      className={`text-left p-3 rounded-xl border-2 transition-all duration-200 cursor-pointer flex items-start gap-2 text-xs sm:text-sm font-bold h-full ${
                        isSelected
                          ? 'bg-rose-100/80 border-rose-600 text-rose-950 shadow-[3px_3px_0px_0px_rgba(225,29,72,1)] translate-x-[1px] translate-y-[1px]'
                          : 'bg-white hover:bg-rose-50/50 border-brand-dark text-brand-dark shadow-[2px_2px_0px_0px_rgba(26,26,26,1)] active:translate-y-0.5 active:shadow-[1px_1px_0px_0px_rgba(26,26,26,1)]'
                      }`}
                    >
                      <span className="bg-rose-600/10 text-rose-700 w-5 h-5 rounded-full flex items-center justify-center text-[10px] shrink-0 font-bold border border-rose-200">
                        {index + 1}
                      </span>
                      <span className="flex-1 leading-snug">{penalty}</span>
                      {isSelected && (
                        <Check className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Special alternative option: THA & ĐÓNG QUỸ */}
            <div className="border-t-2 border-dashed border-brand-dark/25 pt-4">
              <p className="text-xs font-mono font-bold text-amber-800 uppercase tracking-wider mb-2.5">
                💸 LỰA CHỌN THAY THẾ (QUỸ LỚP):
              </p>
              
              <button
                type="button"
                onClick={() => {
                  if (soundEnabled) SoundEffects.playClick();
                  setSelectedPenaltyIndex(-1);
                  setShowQrPanel(true); // Auto-expand QR when selected
                }}
                className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-bold ${
                  selectedPenaltyIndex === -1
                    ? 'bg-amber-100 border-amber-600 text-amber-950 shadow-[3px_3px_0px_0px_rgba(217,119,6,1)] translate-x-[1px] translate-y-[1px]'
                    : 'bg-amber-50 hover:bg-amber-100/50 border-brand-dark text-amber-900 shadow-[2px_2px_0px_0px_rgba(26,26,26,1)] active:translate-y-0.5 active:shadow-[1px_1px_0px_0px_rgba(26,26,26,1)]'
                }`}
              >
                <div className="flex items-start gap-3">
                  <span className="text-2xl shrink-0 mt-0.5">💸</span>
                  <div>
                    <h4 className="text-sm sm:text-base font-serif font-black">XIN "THA" VÀ ĐÓNG QUỸ ỦNG HỘ LỚP</h4>
                    <p className="text-[10px] sm:text-xs text-amber-900/80 font-medium mt-1 leading-relaxed">
                      Nói dõng dạc từ <b>"THA"</b> trước MC/lớp và đóng góp <b>200.000đ</b> vào quỹ qua mã VietQR.
                    </p>
                  </div>
                </div>
                <div className="shrink-0 flex items-center gap-1.5 self-end sm:self-auto">
                  {selectedPenaltyIndex === -1 ? (
                    <span className="bg-amber-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">Đã Chọn ✓</span>
                  ) : (
                    <span className="bg-amber-600/10 border border-amber-500/30 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">Lựa chọn này ➔</span>
                  )}
                </div>
              </button>

              {/* Expandable QR info */}
              {selectedPenaltyIndex === -1 && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-3 bg-white border-2 border-brand-dark p-4 rounded-xl flex flex-col md:flex-row items-center gap-5 shadow-[3px_3px_0px_0px_rgba(26,26,26,1)]"
                >
                  <div className="shrink-0 flex flex-col items-center gap-1.5">
                    <img 
                      src="https://img.vietqr.io/image/cake-42328502-compact2.png?amount=200000&addInfo=THA&accountName=QUY%20CHUNG%20C%20HAMRONG%20CUA%20NGUYEN%20TRONG%20HUYNH" 
                      alt="VietQR CAKE 42328502" 
                      className="w-40 h-40 border-2 border-brand-dark/10 rounded-lg shadow-inner"
                      referrerPolicy="no-referrer"
                    />
                    <span className="text-[9px] font-mono font-bold text-brand-dark/50 tracking-wide uppercase">VietQR Chuyển Khoản</span>
                  </div>
                  <div className="flex-1 w-full space-y-2">
                    <div className="bg-brand-cream/50 p-3 rounded-lg border border-brand-dark/10 text-xs space-y-1.5">
                      <p className="text-brand-dark"><b>Ngân hàng:</b> <span className="font-mono text-brand-orange font-bold">CAKE by VPBank</span></p>
                      <p className="text-brand-dark"><b>Số tài khoản:</b> <span className="font-mono text-brand-green font-bold text-sm">42328502</span></p>
                      <p className="text-brand-dark"><b>Chủ tài khoản:</b> <span className="font-extrabold text-[11px] uppercase">QUY CHUNG C HAMRONG CUA NGUYEN TRONG HUYNH</span></p>
                      <p className="text-brand-dark"><b>Số tiền đóng quỹ:</b> <span className="text-sm font-black text-rose-600">200.000đ</span></p>
                      <p className="text-brand-dark"><b>Nội dung chuyển:</b> <span className="bg-brand-orange/20 text-brand-orange px-1.5 py-0.5 rounded font-mono font-black">THA</span></p>
                    </div>
                    <p className="text-[10px] text-amber-900 font-medium leading-relaxed italic">
                      💡 Mẹo: Quét mã QR bằng mọi ứng dụng ngân hàng hoặc ví điện tử để tự động điền đúng Số tiền (200.000đ) và Nội dung chuyển khoản (THA).
                    </p>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Actions Footer */}
            <div className="flex gap-3 border-t-2 border-brand-dark/10 pt-4">
              <button
                type="button"
                onClick={() => {
                  if (soundEnabled) SoundEffects.playClick();
                  setShowPenaltyModal(false);
                }}
                className="flex-1 bg-white hover:bg-brand-dark/5 text-brand-dark border-2 border-brand-dark py-3 rounded-xl font-bold text-xs sm:text-sm shadow-[2px_2px_0px_0px_rgba(26,26,26,1)] active:translate-y-0.5 active:shadow-[1px_1px_0px_0px_rgba(26,26,26,1)] cursor-pointer text-center"
              >
                Đóng / Quay lại
              </button>
              <button
                type="button"
                disabled={selectedPenaltyIndex === null}
                onClick={() => {
                  if (soundEnabled) {
                    if (selectedPenaltyIndex === -1) {
                      SoundEffects.playCorrect();
                    } else {
                      SoundEffects.playSchoolBell();
                    }
                  }
                  setShowPenaltyModal(false);
                }}
                className={`flex-1 py-3 rounded-xl font-bold text-xs sm:text-sm border-2 text-center transition-all ${
                  selectedPenaltyIndex !== null
                    ? 'bg-rose-600 hover:bg-rose-700 text-white border-brand-dark shadow-[2px_2px_0px_0px_rgba(26,26,26,1)] active:translate-y-0.5 active:shadow-[1px_1px_0px_0px_rgba(26,26,26,1)] cursor-pointer'
                    : 'bg-brand-dark/5 text-brand-dark/40 border-brand-dark/10 cursor-not-allowed'
                }`}
              >
                Xác nhận & Thực hiện 🎯
              </button>
            </div>
            
          </div>
        </div>
      )}

      {/* Password Verification Modal for Coordinate Editor */}
      {showPasswordPrompt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-brand-cream border-4 border-brand-dark rounded-2xl p-6 max-w-sm w-full shadow-[8px_8px_0px_0px_rgba(26,26,26,1)] space-y-4 animate-scale-up">
            <div className="flex items-center gap-3 border-b-2 border-brand-dark pb-3">
              <span className="text-2xl">🔒</span>
              <div>
                <h3 className="font-serif font-black text-brand-dark text-base">XÁC MINH QUẢN TRỊ</h3>
                <p className="text-[10px] text-brand-dark/60 font-medium">Cần mật khẩu để truy cập bộ chỉnh sửa</p>
              </div>
            </div>

            <form 
              onSubmit={(e) => {
                e.preventDefault();
                if (passwordInput === 'Abcd@1993') {
                  setAdminMode(true);
                  setShowPasswordPrompt(false);
                  setPasswordInput('');
                  setPasswordError('');
                  if (classmatesList.length > 0) {
                    setEditingClassmateId(classmatesList[0].id);
                  }
                } else {
                  setPasswordError('Mật khẩu không chính xác. Vui lòng thử lại!');
                }
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-xs font-bold text-brand-dark mb-1">Mật khẩu quản trị:</label>
                <input
                  type="password"
                  autoFocus
                  value={passwordInput}
                  onChange={(e) => {
                    setPasswordInput(e.target.value);
                    if (passwordError) setPasswordError('');
                  }}
                  placeholder="Nhập mật khẩu..."
                  className="w-full bg-white border-2 border-brand-dark rounded-xl px-3 py-2 text-sm font-mono text-center focus:outline-none focus:ring-2 focus:ring-brand-orange"
                />
                {passwordError && (
                  <p className="text-[10px] text-rose-500 font-bold mt-1.5 flex items-center gap-1">
                    ⚠️ {passwordError}
                  </p>
                )}
              </div>

              <div className="flex gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setShowPasswordPrompt(false);
                    setPasswordInput('');
                    setPasswordError('');
                  }}
                  className="flex-1 bg-white hover:bg-brand-dark/5 text-brand-dark border-2 border-brand-dark py-2 rounded-xl font-bold text-xs shadow-[2px_2px_0px_0px_rgba(26,26,26,1)] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_rgba(26,26,26,1)] cursor-pointer text-center"
                >
                  Hủy bỏ
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-brand-orange hover:bg-brand-orange/95 text-white border-2 border-brand-dark py-2 rounded-xl font-bold text-xs shadow-[2px_2px_0px_0px_rgba(26,26,26,1)] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_rgba(26,26,26,1)] cursor-pointer text-center"
                >
                  Xác nhận
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
