import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { slidesData } from './data/slides';
import { PresenterPanel } from './components/PresenterPanel';
import { 
  TitleBackdrop, WhatsAppSimulation, PingSandbox, TypesOfNetworks, 
  TopologiesSandbox, TransmissionMediaCompare, HardwareLineup 
} from './components/InteractiveDiagrams';
import { 
  DataTravelsFlowchart, MacCardGenerator, IPAddressStructure, 
  SubnetMaskStencil, DHCPHandshake, DNSLookupResolver, VirtualPortsBuilding 
} from './components/AddressingInteractive';
import { 
  TCPvsUDPFireSim, OSIModelStack, PerformanceSandbox, 
  WiresharkConsole, NmapTerminal, CareerPathGrid, SummaryJourneyMap, QABoardSimulator 
} from './components/ProtocolsInteractive';
import { 
  ChevronLeft, ChevronRight, Menu, X, Monitor, Keyboard, HelpCircle, GraduationCap, ServerCrash,
  ChevronDown, ChevronUp, Clock, User, Edit3, Play, Pause, RotateCcw, Check, Sparkles
} from 'lucide-react';

const SECTIONS = [
  {
    title: "1. Network Essentials",
    slideIds: [1, 2, 3, 4, 5, 6, 7],
  },
  {
    title: "2. Addressing & Discovery",
    slideIds: [8, 9, 10, 11, 12, 13, 14],
  },
  {
    title: "3. Protocols & Analysis",
    slideIds: [15, 16, 17, 18, 19],
  },
  {
    title: "4. Careers & Review",
    slideIds: [20, 21, 22],
  }
];

export default function App() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isPresenterMode, setIsPresenterMode] = useState(true);
  const [showKeyboardHelp, setShowKeyboardHelp] = useState(false);

  const [presenterName, setPresenterName] = useState<string>("");
  const [isEditingPresenter, setIsEditingPresenter] = useState<boolean>(false);
  const [tempPresenterName, setTempPresenterName] = useState<string>("");
  const [showWelcomeModal, setShowWelcomeModal] = useState<boolean>(true);

  // Timer states
  const [secondsElapsed, setSecondsElapsed] = useState<number>(0);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(true);

  // Timer effect
  useEffect(() => {
    let interval: any = null;
    if (isTimerRunning) {
      interval = setInterval(() => {
        setSecondsElapsed((prev) => prev + 1);
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isTimerRunning]);

  // Helper to format MM:SS
  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const [expandedSections, setExpandedSections] = useState<{ [key: string]: boolean }>({
    "1. Network Essentials": true,
    "2. Addressing & Discovery": false,
    "3. Protocols & Analysis": false,
    "4. Careers & Review": false,
  });

  const totalSlides = slidesData.length;
  const currentSlide = slidesData[slideIndex];
  const nextSlide = slideIndex < totalSlides - 1 ? slidesData[slideIndex + 1] : null;

  // Auto-expand section containing current slide
  useEffect(() => {
    const activeSlideId = currentSlide.id;
    const activeSection = SECTIONS.find(s => s.slideIds.includes(activeSlideId));
    if (activeSection) {
      setExpandedSections(prev => ({
        ...prev,
        [activeSection.title]: true
      }));
    }
  }, [currentSlide.id]);

  const toggleSection = (sectionTitle: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionTitle]: !prev[sectionTitle]
    }));
  };

  const handleNext = useCallback(() => {
    setSlideIndex((prev) => Math.min(prev + 1, totalSlides - 1));
  }, [totalSlides]);

  const handlePrev = useCallback(() => {
    setSlideIndex((prev) => Math.max(prev - 1, 0));
  }, []);

  // Keyboard navigation listeners
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return; // ignore in form fields/terminals
      }
      if (e.key === 'ArrowRight' || e.key === 'Space') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 'p' || e.key === 'P') {
        setIsPresenterMode((prev) => !prev);
      } else if (e.key === 's' || e.key === 'S') {
        setIsSidebarOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev]);

  const renderInteractiveSandbox = (id: number) => {
    switch (id) {
      case 1: return <TitleBackdrop />;
      case 2: return <WhatsAppSimulation />;
      case 3: return <PingSandbox />;
      case 4: return <TypesOfNetworks />;
      case 5: return <TopologiesSandbox />;
      case 6: return <TransmissionMediaCompare />;
      case 7: return <HardwareLineup />;
      case 8: return <DataTravelsFlowchart />;
      case 9: return <MacCardGenerator />;
      case 10: return <IPAddressStructure />;
      case 11: return <SubnetMaskStencil />;
      case 12: return <DHCPHandshake />;
      case 13: return <DNSLookupResolver />;
      case 14: return <VirtualPortsBuilding />;
      case 15: return <TCPvsUDPFireSim />;
      case 16: return <OSIModelStack />;
      case 17: return <PerformanceSandbox />;
      case 18: return <WiresharkConsole />;
      case 19: return <NmapTerminal />;
      case 20: return <CareerPathGrid />;
      case 21: return <SummaryJourneyMap />;
      case 22: return <QABoardSimulator />;
      default: return null;
    }
  };

  return (
    <div id="app-root-container" className="flex flex-col h-screen bg-black text-slate-100 font-sans overflow-hidden">
      
      {/* Top Navigation Header */}
      <header id="workshop-header" className="bg-zinc-950 border-b border-zinc-900 px-4 py-3 flex items-center justify-between shrink-0 gap-4 flex-wrap md:flex-nowrap">
        <div className="flex items-center gap-3 min-w-0">
          <button
            id="sidebar-toggle-btn"
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-1.5 rounded bg-zinc-900 hover:bg-zinc-800 transition text-slate-300 shrink-0 cursor-pointer"
            title="Toggle Slide Index"
          >
            {isSidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
          <div className="flex items-center gap-2 min-w-0">
            <GraduationCap className="w-5.5 h-5.5 text-emerald-400 shrink-0" />
            <div className="min-w-0">
              <h1 id="app-heading" className="text-sm font-bold tracking-tight text-white flex items-center gap-1.5 flex-wrap">
                <span className="truncate">SKILL Exchange</span>
                <span className="text-zinc-700 font-normal hidden sm:inline">|</span>
                <span className="text-emerald-400 font-semibold text-xs sm:text-sm truncate">Computer Networking & Hardware Systems</span>
              </h1>
              <p id="app-subheading" className="text-[10px] text-zinc-400 font-mono truncate">
                An initiative by GFG Campus body ITER
              </p>
            </div>
          </div>
        </div>

        {/* Live Timer Clock & Presenter Name Controls */}
        <div className="flex items-center gap-2 bg-black/60 px-2.5 py-1 sm:px-4 sm:py-1.5 rounded-full border border-zinc-800 shrink-0">
          {/* Tutor Info */}
          <div className="flex items-center gap-1.5 sm:gap-2 border-r border-zinc-850 pr-2.5 sm:pr-4">
            <User className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            {isEditingPresenter ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setPresenterName(tempPresenterName.trim() || "ITER Tutor");
                  setIsEditingPresenter(false);
                }}
                className="flex items-center gap-1"
              >
                <input
                  type="text"
                  value={tempPresenterName}
                  onChange={(e) => setTempPresenterName(e.target.value)}
                  placeholder="Name..."
                  className="bg-black border border-zinc-700 text-[11px] px-1.5 py-0.5 rounded text-white font-medium focus:outline-none focus:border-emerald-500 w-24 sm:w-32"
                  autoFocus
                  onBlur={() => {
                    setPresenterName(tempPresenterName.trim() || "ITER Tutor");
                    setIsEditingPresenter(false);
                  }}
                />
                <button
                  type="submit"
                  className="p-1 rounded bg-emerald-500/15 text-emerald-400 hover:bg-emerald-500/25 transition shrink-0"
                >
                  <Check className="w-3 h-3" />
                </button>
              </form>
            ) : presenterName ? (
              <div className="flex items-center gap-1">
                <span className="text-[11px] sm:text-xs font-semibold text-slate-200 truncate max-w-[85px] sm:max-w-[130px]">
                  Tutor: <span className="text-emerald-400 font-bold">{presenterName}</span>
                </span>
                <button
                  onClick={() => {
                    setTempPresenterName(presenterName);
                    setIsEditingPresenter(true);
                  }}
                  className="p-0.5 rounded hover:bg-zinc-800 text-slate-400 hover:text-white transition shrink-0"
                  title="Change Tutor Name"
                >
                  <Edit3 className="w-3 h-3" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  setTempPresenterName("");
                  setIsEditingPresenter(true);
                }}
                className="text-[11px] sm:text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition flex items-center gap-1 animate-pulse shrink-0"
              >
                <span>Set Tutor</span>
              </button>
            )}
          </div>

          {/* Session Timer */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <Clock className="w-3.5 h-3.5 text-slate-400 animate-pulse shrink-0" />
            <span className="text-[11px] sm:text-xs font-mono font-bold text-slate-200 w-11 text-center shrink-0">
              {formatTime(secondsElapsed)}
            </span>
            <div className="flex items-center gap-0.5 sm:gap-1">
              <button
                onClick={() => setIsTimerRunning(!isTimerRunning)}
                className={`p-1 rounded transition shrink-0 ${
                  isTimerRunning 
                    ? 'hover:bg-amber-500/10 text-amber-500' 
                    : 'hover:bg-emerald-500/10 text-emerald-400'
                }`}
                title={isTimerRunning ? "Pause Timer" : "Start Timer"}
              >
                {isTimerRunning ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
              </button>
              <button
                onClick={() => setSecondsElapsed(0)}
                className="p-1 rounded hover:bg-zinc-800 text-slate-400 hover:text-white transition shrink-0"
                title="Reset Timer"
              >
                <RotateCcw className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>

        {/* Toolbar controls */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            id="keyboard-help-btn"
            onClick={() => setShowKeyboardHelp(!showKeyboardHelp)}
            className="p-1.5 rounded bg-zinc-900 hover:bg-zinc-800 transition text-slate-400 hover:text-white"
            title="Keyboard Shortcuts"
          >
            <Keyboard className="w-4 h-4" />
          </button>
          <button
            id="toggle-presentation-btn"
            onClick={() => setIsPresenterMode(!isPresenterMode)}
            className={`flex items-center gap-1.5 px-3 py-1 rounded text-xs font-mono transition ${
              isPresenterMode 
                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-semibold' 
                : 'bg-zinc-900 hover:bg-zinc-800 text-slate-300'
            }`}
          >
            <Monitor className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{isPresenterMode ? "Presenter Console ON" : "Presentation Mode"}</span>
            <span className="sm:hidden">{isPresenterMode ? "Console ON" : "Presenter"}</span>
          </button>
        </div>
      </header>

      {/* Main Workspace Frame */}
      <div id="main-workspace-frame" className="flex-1 flex overflow-hidden min-h-0 relative">
        
        {/* Sidebar Index drawer */}
        <AnimatePresence>
          {isSidebarOpen && (
            <motion.aside
              id="slide-sidebar-drawer"
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 260, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="bg-zinc-950 border-r border-zinc-900 flex flex-col h-full shrink-0 relative z-20"
            >
              <div className="p-3 border-b border-zinc-900 flex items-center justify-between">
                <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider font-bold">Workshop Slides</span>
                <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded font-bold">22 Chapters</span>
              </div>
              <div className="flex-1 overflow-y-auto p-1.5 space-y-2">
                {SECTIONS.map((section) => {
                  const isExpanded = !!expandedSections[section.title];
                  return (
                    <div key={section.title} className="space-y-1">
                      {/* Collapsible Header Button */}
                      <button
                        onClick={() => toggleSection(section.title)}
                        className="w-full flex items-center justify-between px-2.5 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-850 border border-zinc-850 hover:border-zinc-800 transition text-left cursor-pointer"
                      >
                        <span className="text-xs font-bold text-white tracking-tight font-sans">
                          {section.title}
                        </span>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <span className="text-[9px] font-mono font-medium text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded-full">
                            {section.slideIds.length}
                          </span>
                          {isExpanded ? (
                            <ChevronUp className="w-3.5 h-3.5 text-zinc-400" />
                          ) : (
                            <ChevronDown className="w-3.5 h-3.5 text-zinc-400" />
                          )}
                        </div>
                      </button>

                      {/* Section Slides List */}
                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden pl-1 space-y-0.5"
                          >
                            {section.slideIds.map((slideId) => {
                              const slideIdx = slidesData.findIndex(s => s.id === slideId);
                              if (slideIdx === -1) return null;
                              const slide = slidesData[slideIdx];
                              const isActive = slideIndex === slideIdx;
                              return (
                                <button
                                  key={slide.id}
                                  onClick={() => setSlideIndex(slideIdx)}
                                  className={`w-full text-left p-2 rounded-lg text-xs font-sans transition flex items-start gap-2 cursor-pointer ${
                                    isActive 
                                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-semibold shadow' 
                                      : 'hover:bg-zinc-900/60 text-zinc-400 hover:text-white'
                                  }`}
                                >
                                  <span className="font-mono text-[10px] text-zinc-500 w-4 block shrink-0 text-right mt-0.5">{slide.id}</span>
                                  <div className="truncate">
                                    <div className="truncate">{slide.title}</div>
                                    <div className="text-[9px] text-zinc-500 truncate mt-0.5 font-mono font-normal">{slide.subtitle}</div>
                                  </div>
                                </button>
                              );
                            })}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>

              {/* Side-collapse tab handle */}
              <button
                onClick={() => setIsSidebarOpen(false)}
                className="absolute top-1/2 -translate-y-1/2 right-0 translate-x-1/2 z-30 w-5 h-12 bg-zinc-950 hover:bg-zinc-900 text-zinc-400 hover:text-emerald-400 border border-zinc-800 rounded-r-md flex items-center justify-center transition-all cursor-pointer shadow-md group hover:shadow-[0_0_12px_rgba(16,185,129,0.15)]"
                title="Collapse Sidebar"
              >
                <ChevronLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
              </button>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Quick expand side handle tab (when sidebar is closed) */}
        {!isSidebarOpen && (
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-40 w-5 h-16 bg-zinc-950 hover:bg-zinc-900 text-zinc-400 hover:text-emerald-400 border border-zinc-800 border-l-0 rounded-r-md flex flex-col items-center justify-center gap-1 transition-all cursor-pointer shadow-lg group hover:shadow-[0_0_12px_rgba(16,185,129,0.15)]"
            title="Expand Sidebar"
          >
            <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        )}

        {/* Presentation Body Area */}
        <main id="presentation-main-stage" className="flex-1 flex flex-col overflow-hidden bg-black">
          
          {/* 16:9 Viewport Slide Container */}
          <div id="slide-viewport-wrapper" className="flex-1 p-6 flex flex-col min-h-0 relative">
            <div className="w-full h-full flex flex-col md:flex-row gap-6 border border-zinc-900 rounded-2xl bg-black p-6 shadow-2xl relative overflow-hidden">
              
              {/* Left Column: Core Concepts */}
              <div id="left-column-bullets" className="w-full md:w-96 flex flex-col justify-between shrink-0">
                <div className="space-y-4">
                  <div>
                    <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-wider font-bold block mb-1">
                      Slide {currentSlide.id} of {totalSlides}
                    </span>
                    <h2 id="current-slide-title" className="text-xl md:text-2xl font-bold text-white tracking-tight font-sans leading-tight">
                      {currentSlide.title}
                    </h2>
                    {currentSlide.subtitle && (
                      <p id="current-slide-subtitle" className="text-xs text-zinc-400 font-mono mt-1.5 italic">
                        {currentSlide.subtitle}
                      </p>
                    )}
                  </div>

                  {/* Bullet points staggered reveal */}
                  {currentSlide.bullets && (
                    <ul id="slide-bullets-list" className="space-y-3 pt-3">
                      {currentSlide.bullets.map((bullet, idx) => (
                        <motion.li
                          key={idx}
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.1, duration: 0.3 }}
                          className="flex items-start gap-2.5 text-xs md:text-sm text-zinc-200 leading-relaxed font-sans font-medium"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 mt-1.5 animate-pulse" />
                          <span>{bullet}</span>
                        </motion.li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Local Nav buttons */}
                <div className="flex gap-2 mt-6 md:mt-0">
                  <button
                    id="prev-slide-nav-btn"
                    onClick={handlePrev}
                    disabled={slideIndex === 0}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 border border-zinc-800 hover:border-zinc-700 bg-zinc-900/50 hover:bg-zinc-900 disabled:opacity-40 text-slate-300 text-xs rounded-xl font-mono transition cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" /> Previous
                  </button>
                  <button
                    id="next-slide-nav-btn"
                    onClick={handleNext}
                    disabled={slideIndex === totalSlides - 1}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 border border-zinc-800 hover:border-zinc-700 bg-zinc-900/50 hover:bg-zinc-900 disabled:opacity-40 text-slate-300 text-xs rounded-xl font-mono transition cursor-pointer"
                  >
                    Next <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Right Column: Real-time interactive Sandbox */}
              <div id="right-column-interactive-box" className="flex-1 bg-zinc-950/40 border border-zinc-900 rounded-2xl overflow-hidden min-h-[300px] md:min-h-0 flex flex-col relative">
                {renderInteractiveSandbox(currentSlide.id)}
              </div>

            </div>
          </div>

          {/* Bottom Presenter Drawer (only visible in presenter mode) */}
          {isPresenterMode && (
            <div id="presenter-drawer-container" className="h-[280px] shrink-0 border-t border-zinc-900">
              <PresenterPanel
                currentSlide={currentSlide}
                nextSlide={nextSlide}
                onNavigate={(idx) => setSlideIndex(idx)}
                onTogglePresenterMode={() => setIsPresenterMode(!isPresenterMode)}
                isPresenterMode={isPresenterMode}
                totalSlides={totalSlides}
              />
            </div>
          )}

        </main>

      </div>

      {/* Keyboard Shortcuts Help Dialog Overlay */}
      {showKeyboardHelp && (
        <div id="shortcuts-modal-overlay" className="absolute inset-0 bg-black/85 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-zinc-950 border border-zinc-900 rounded-2xl max-w-sm w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-zinc-900 pb-2">
              <h3 className="text-sm font-bold text-white">Presenter Shortcuts</h3>
              <button onClick={() => setShowKeyboardHelp(false)} className="text-zinc-500 hover:text-white cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3 text-xs font-mono text-zinc-300">
              <div className="flex justify-between">
                <span>Next Slide</span>
                <span className="bg-black px-2 py-0.5 rounded border border-zinc-800">Space / ArrowRight</span>
              </div>
              <div className="flex justify-between">
                <span>Previous Slide</span>
                <span className="bg-black px-2 py-0.5 rounded border border-zinc-800">ArrowLeft</span>
              </div>
              <div className="flex justify-between">
                <span>Toggle Console</span>
                <span className="bg-black px-2 py-0.5 rounded border border-zinc-800">P</span>
              </div>
              <div className="flex justify-between">
                <span>Toggle Sidebar</span>
                <span className="bg-black px-2 py-0.5 rounded border border-zinc-800">S</span>
              </div>
            </div>
            <button
              id="close-shortcuts-btn"
              onClick={() => setShowKeyboardHelp(false)}
              className="w-full bg-emerald-500 hover:bg-emerald-600 text-zinc-950 font-sans font-bold text-xs py-2 rounded-lg transition cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      {/* Welcome / Presenter Name Initial Query Modal */}
      {showWelcomeModal && (
        <div id="welcome-modal-overlay" className="absolute inset-0 bg-black/90 flex items-center justify-center z-50 p-4 backdrop-blur-md">
          <div className="bg-zinc-950 border border-zinc-900 rounded-2xl max-w-md w-full p-6 space-y-5 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-500 animate-pulse" />
            
            <div className="flex items-center gap-2 text-emerald-400">
              <Sparkles className="w-4 h-4 animate-pulse" />
              <span className="text-[10px] font-mono font-bold tracking-widest uppercase">GFG Campus body ITER presents</span>
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-bold text-white tracking-tight">
                Welcome to <span className="text-emerald-400 font-extrabold">SKILL Exchange</span>
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Thank you for hosting this interactive engineering workshop on Computer Networking & Hardware Systems! Please enter the speaker or tutor's name to personalize the workspace:
              </p>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const trimmed = tempPresenterName.trim();
                setPresenterName(trimmed || "ITER Tutor");
                setShowWelcomeModal(false);
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-[10px] font-mono uppercase tracking-wider text-zinc-500 mb-1.5 font-bold">
                  Tutor / Presenter Name
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                  <input
                    type="text"
                    value={tempPresenterName}
                    onChange={(e) => setTempPresenterName(e.target.value)}
                    placeholder="e.g. Prof. Ayush Pradhan"
                    className="w-full bg-black border border-zinc-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20 text-white pl-10 pr-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium placeholder-zinc-700 focus:outline-none transition"
                    autoFocus
                  />
                </div>
              </div>

              <div className="flex gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setPresenterName("ITER Tutor");
                    setShowWelcomeModal(false);
                  }}
                  className="flex-1 py-2 px-3 border border-zinc-800 hover:border-zinc-700 bg-zinc-900 text-zinc-400 hover:text-white text-xs rounded-xl font-medium transition cursor-pointer"
                >
                  Skip Customization
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 px-3 bg-emerald-500 hover:bg-emerald-600 text-zinc-950 font-bold text-xs rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  Launch Slide Deck <Check className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
