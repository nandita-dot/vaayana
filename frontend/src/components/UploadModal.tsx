import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { 
  extractPdf, 
  extractImage, 
  generateLessonFromBackend, 
  generateTemplateLesson,
  regenerateSection,
  checkAiStatus,
  checkCachedLesson,
  approveLessonOnBackend,
  previewChapterPages
} from '../services/api';
import { saveLesson } from '../services/storage';
import { 
  Subject, 
  Grade, 
  Lesson, 
  ConceptItem, 
  VocabularyItem, 
  QuizQuestion,
  AiStatusResponse,
  DocumentAudit,
  DetectedChapter,
  DiagnosticLog
} from '../types';
import { 
  X, 
  Upload, 
  Sparkles, 
  FileText, 
  CheckCircle2, 
  Loader2, 
  BookOpen,
  ArrowRight,
  Info,
  AlertTriangle,
  RefreshCw,
  Plus,
  Trash2,
  Edit3,
  Layers,
  HelpCircle,
  ExternalLink,
  ChevronRight,
  Clock,
  Eye,
  BookMarked,
  Check,
  Volume2
} from 'lucide-react';
import { pronounceWord, syllabifyWord } from '../services/phonicsService';
import { VocabularyIllustration2D } from './illustrations/VocabularyIllustration2D';
import { extractOrderedReadingSections } from '../utils/readingSections';

interface UploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLessonCreated?: (lesson: Lesson) => void;
  defaultSubject?: Subject;
  defaultGrade?: Grade;
  editingLesson?: Lesson | null;
}

const KERALA_PRESETS: Array<{ grade: Grade; subject: Subject; chapter: string }> = [
  { grade: 'Class 4', subject: 'Mathematics', chapter: 'വരകളും രൂപങ്ങളും: ദ്വിമാന - ത്രിമാന രൂപങ്ങൾ (Lines and Shapes: 2D & 3D Geometry)' },
  { grade: 'Class 4', subject: 'Mathematics', chapter: 'ബന്ധം കണ്ടെത്താം: സംഖ്യാ പാറ്റേണുകളും അബാക്കസും (Find the Relation: Patterns, Toto 9999 & Abacus)' },
  { grade: 'Class 4', subject: 'Mathematics', chapter: 'എത്രയെത്ര സംഖ്യകൾ?: റോമൻ സംഖ്യകളും സമയവും (How Many Numbers? Wheel, Roman Numerals & Clocks)' },
  { grade: 'Class 4', subject: 'Mathematics', chapter: 'സംഖ്യകൾ വളരുന്നു: 1000 ആകുന്ന ജോടികളും സങ്കലന രീതികളും (Increasing Numbers: Pairs to 1000 & Ways to Add)' },
  { grade: 'Class 4', subject: 'Mathematics', chapter: "സമയം എത്രയായി?: ക്ലോക്കുകളും കലണ്ടർ ഗണിതവും (It's Time! Clocks, Elapsed Time & Calendar)" },
  { grade: 'Class 4', subject: 'Mathematics', chapter: 'സംഖ്യകൾ കുറയുന്നു: അബാക്കസ് കുറയ്ക്കലും ഇന്ത്യൻ കറൻസിയും (Decreasing Numbers: Abacus Subtraction, Borrowing & Currency)' },
  { grade: 'Class 4', subject: 'Environmental Studies', chapter: 'നമുക്ക് ചുറ്റും പല രൂപങ്ങളിൽ (Around Us in Different Forms)' },
  { grade: 'Class 4', subject: 'Environmental Studies', chapter: 'ആകാശവിസ്മയങ്ങൾ (Marvels of the Sky)' },
  { grade: 'Class 4', subject: 'Environmental Studies', chapter: 'ദിശകൾ അറിയാം, നാടറിയാം: വഴിയറിയാം നാടറിയാം (Know the Directions and Know Our Homeland)' },
  { grade: 'Class 4', subject: 'English', chapter: 'The Seed of Truth: Pingala and the Roasted Seed (Unit 1)' },
  { grade: 'Class 4', subject: 'English', chapter: 'The Wooden Cup: Love, Kindness & Elders (Unit 2)' },
];

export const UploadModal: React.FC<UploadModalProps> = ({
  isOpen,
  onClose,
  onLessonCreated,
  defaultSubject = 'Mathematics',
  defaultGrade = 'Class 4',
  editingLesson = null,
}) => {
  const { language } = useLanguage();
  const navigate = useNavigate();

  // Mode: 'input' -> 'generating' -> 'review'
  const [modalMode, setModalMode] = useState<'input' | 'generating' | 'review'>('input');
  const [reviewTab, setReviewTab] = useState<'overview' | 'story' | 'concepts' | 'vocabulary' | 'activities' | 'quiz'>('overview');

  const [activeInputTab, setActiveInputTab] = useState<'upload' | 'text' | 'preset'>('upload');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [extractedSnippet, setExtractedSnippet] = useState<string>('');
  const [fileHash, setFileHash] = useState<string>('');
  const [cachedExistingLesson, setCachedExistingLesson] = useState<Lesson | null>(null);
  const [subject, setSubject] = useState<Subject>(defaultSubject);
  const [grade, setGrade] = useState<Grade>('Class 4');
  const [chapterTitle, setChapterTitle] = useState<string>('');
  const [rawText, setRawText] = useState<string>('');
  
  // AI Status
  const [aiStatus, setAiStatus] = useState<AiStatusResponse>({
    aiAvailable: false,
    model: 'offline_local',
    provider: 'Offline Local Pipeline'
  });

  // Loading & Step indicators
  const [isLoading, setIsLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState<string>('');
  const [regeneratingSection, setRegeneratingSection] = useState<string | null>(null);

  // Lesson being reviewed / edited
  const [reviewLesson, setReviewLesson] = useState<Lesson | null>(null);
  const [generationWarnings, setGenerationWarnings] = useState<string[]>([]);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Multi-page Document Audit & Chapter Selection State
  const [documentAudit, setDocumentAudit] = useState<DocumentAudit | null>(null);
  const [detectedChapters, setDetectedChapters] = useState<DetectedChapter[]>([]);
  const [selectedChapterIdx, setSelectedChapterIdx] = useState<number | 'custom'>(0);
  const [startPage, setStartPage] = useState<number>(1);
  const [endPage, setEndPage] = useState<number>(1);
  const [chapterPreviewText, setChapterPreviewText] = useState<string>('');
  const [chapterPreviewWords, setChapterPreviewWords] = useState<number>(0);
  const [showPreviewDrawer, setShowPreviewDrawer] = useState<boolean>(false);
  const [forceRegenerate, setForceRegenerate] = useState<boolean>(false);
  const [diagnosticLog, setDiagnosticLog] = useState<DiagnosticLog | null>(null);

  useEffect(() => {
    if (isOpen) {
      checkAiStatus().then(status => {
        setAiStatus(status);
      });

      if (editingLesson) {
        const cloned: Lesson = JSON.parse(JSON.stringify(editingLesson));
        if (cloned.subject === 'English' && (!cloned.readingSections || cloned.readingSections.length === 0)) {
          cloned.readingSections = extractOrderedReadingSections(cloned);
        }
        setReviewLesson(cloned);
        setModalMode('review');
        setReviewTab(editingLesson.subject === 'English' ? 'story' : 'overview');
        setErrorMessage(null);
      } else {
        setReviewLesson(null);
        setModalMode('input');
        setReviewTab('overview');
        setErrorMessage(null);
      }

      // Lock background scrolling and navigation interference while modal is open
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [isOpen, editingLesson]);

  if (!isOpen) return null;

  const wordCount = rawText.trim() ? rawText.trim().split(/\s+/).length : 0;
  const isSourceBrief = wordCount > 0 && wordCount < 25;
  const isSelectedRangeBrief = chapterPreviewWords > 0 && chapterPreviewWords < 20;

  const updatePreviewAndCache = async (sp: number, ep: number, chTitle: string, currentText: string, hash: string) => {
    if (currentText) {
      const prev = await previewChapterPages({
        rawText: currentText,
        startPage: sp,
        endPage: ep
      });
      setChapterPreviewText(prev.text);
      setChapterPreviewWords(prev.wordCount);
    }
    if (hash) {
      const cacheCheck = await checkCachedLesson(hash, sp, ep, chTitle);
      if (cacheCheck.found && cacheCheck.lesson) {
        setCachedExistingLesson(cacheCheck.lesson);
      } else {
        setCachedExistingLesson(null);
      }
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      setIsLoading(true);
      setCachedExistingLesson(null);
      setDocumentAudit(null);
      setDetectedChapters([]);
      const isImg = file.type.startsWith('image/') || /\.(png|jpe?g|webp|bmp)$/i.test(file.name);
      
      setCurrentStep(
        isImg
          ? (language === 'ml' ? 'ചിത്രം പരിശോധിക്കുന്നു...' : 'Analyzing textbook photo scan...')
          : (language === 'ml' ? 'പി.ഡി.എഫ് പരിശോധിക്കുന്നു...' : 'Extracting textbook pages (PyMuPDF / OCR)...')
      );

      const result = isImg ? await extractImage(file) : await extractPdf(file);
      setIsLoading(false);
      if (result.success) {
        setExtractedSnippet(result.previewSnippet);
        setRawText(result.extractedText);
        setDocumentAudit(result.documentAudit || null);
        
        const chapters = result.detectedChapters || (result.documentAudit ? result.documentAudit.detectedChapters : []) || [];
        setDetectedChapters(chapters);

        const totalP = result.documentAudit ? result.documentAudit.totalPages : result.pageCount || 1;
        let initialStart = 1;
        let initialEnd = totalP;
        let initialTitle = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ');

        if (chapters.length > 0) {
          setSelectedChapterIdx(0);
          initialStart = chapters[0].startPage;
          initialEnd = chapters[0].endPage;
          if (chapters[0].title) {
            initialTitle = chapters[0].title;
          }
        } else {
          setSelectedChapterIdx('custom');
          initialStart = 1;
          initialEnd = totalP;
        }

        setStartPage(initialStart);
        setEndPage(initialEnd);
        setChapterTitle(initialTitle);

        if (result.sourceFileHash) {
          setFileHash(result.sourceFileHash);
        }

        await updatePreviewAndCache(
          initialStart, 
          initialEnd, 
          initialTitle, 
          result.extractedText, 
          result.sourceFileHash || ''
        );
      }
    }
  };

  const handleChapterSelect = async (val: string) => {
    if (val === 'custom') {
      setSelectedChapterIdx('custom');
    } else {
      const idx = parseInt(val, 10);
      setSelectedChapterIdx(idx);
      const ch = detectedChapters[idx];
      if (ch) {
        setStartPage(ch.startPage);
        setEndPage(ch.endPage);
        const newTitle = ch.title || chapterTitle;
        setChapterTitle(newTitle);
        await updatePreviewAndCache(ch.startPage, ch.endPage, newTitle, rawText, fileHash);
      }
    }
  };

  const handlePageRangeChange = async (newStart: number, newEnd: number) => {
    const sp = Math.max(1, newStart);
    const ep = Math.max(sp, newEnd);
    setStartPage(sp);
    setEndPage(ep);
    await updatePreviewAndCache(sp, ep, chapterTitle, rawText, fileHash);
  };

  const handleSelectPreset = (preset: typeof KERALA_PRESETS[0]) => {
    setGrade('Class 4');
    setSubject(preset.subject);
    setChapterTitle(preset.chapter);
    setDocumentAudit(null);
    setDetectedChapters([]);
    setSelectedChapterIdx('custom');
    setStartPage(1);
    setEndPage(1);
    const pText = `SCERT Kerala Class 4 Syllabus: ${preset.chapter}. Focus on visual understanding, interactive smartboard inquiry, and bilingual explanations.`;
    setRawText(pText);
    setChapterPreviewText(pText);
    setChapterPreviewWords(pText.split(/\s+/).length);
    setCachedExistingLesson(null);
  };

  const handleGenerate = async (forceTemplate: boolean = false) => {
    if (!chapterTitle.trim()) {
      alert(language === 'ml' ? 'ദയവായി പാഠത്തിന്റെ പേര് നൽകുക.' : 'Please provide a chapter title.');
      return;
    }

    setErrorMessage(null);
    setModalMode('generating');
    setCurrentStep(
      language === 'ml'
        ? (aiStatus.aiAvailable && !forceTemplate ? 'ലോക്കൽ SCERT എഞ്ചിൻ പേജുകൾ പരിശോധിക്കുന്നു...' : 'SCERT ക്ലാസ്സ് 4 മാതൃക തയ്യാറാക്കുന്നു...')
        : (aiStatus.aiAvailable && !forceTemplate ? `Offline Engine analyzing pages ${startPage}–${endPage} & grounding concepts...` : 'Scaffolding SCERT Class 4 curriculum lesson...')
    );

    try {
      if (aiStatus.aiAvailable && !forceTemplate) {
        const response = await generateLessonFromBackend({
          rawText: rawText || chapterTitle,
          subject,
          grade: 'Class 4',
          chapterTitle,
          sourceFileHash: fileHash,
          sourceFileName: selectedFile?.name,
          startPage,
          endPage,
          selectedChapterTitle: chapterTitle,
          forceRegenerate
        });

        if (response.success && response.lesson) {
          setReviewLesson(response.lesson);
          setGenerationWarnings(response.warnings || []);
          if (response.diagnosticLog) {
            setDiagnosticLog(response.diagnosticLog);
          }
          setModalMode('review');
        } else {
          setErrorMessage(response.error || 'Offline generation failed. You can create an SCERT template scaffold instead.');
          setModalMode('input');
        }
      } else {
        // Teacher chose or needed template scaffold
        const templateLesson = await generateTemplateLesson({
          rawText: rawText || chapterTitle,
          subject,
          grade: 'Class 4',
          chapterTitle,
          startPage,
          endPage,
          selectedChapterTitle: chapterTitle
        });
        setReviewLesson(templateLesson);
        setGenerationWarnings(templateLesson.sourceWarnings || []);
        setModalMode('review');
      }
    } catch (err: any) {
      console.error(err);
      setErrorMessage(err.message || 'Error occurred while generating lesson.');
      setModalMode('input');
    }
  };

  // Section Regeneration handler
  const handleRegenerate = async (section: 'concepts' | 'vocabulary' | 'activities' | 'quiz') => {
    if (!reviewLesson) return;
    setRegeneratingSection(section);

    try {
      const res = await regenerateSection({
        section,
        rawText: rawText || reviewLesson.chapter,
        subject: reviewLesson.subject,
        grade: 'Class 4',
        chapterTitle: reviewLesson.chapter
      });

      if (res.success && res.data) {
        if (section === 'concepts') {
          setReviewLesson({ ...reviewLesson, concepts: res.data });
        } else if (section === 'vocabulary') {
          setReviewLesson({ ...reviewLesson, vocabulary: res.data });
        } else if (section === 'activities') {
          setReviewLesson({ ...reviewLesson, activities: res.data });
        } else if (section === 'quiz') {
          setReviewLesson({ ...reviewLesson, quiz: res.data });
        }
      } else {
        alert(res.error || 'Could not regenerate section.');
      }
    } catch (e: any) {
      alert(`Regeneration failed: ${e.message}`);
    } finally {
      setRegeneratingSection(null);
    }
  };

  // Final Save & Launch with approval status
  const handleSaveLesson = async (launch: boolean = false, asApproved: boolean = true) => {
    if (!reviewLesson) return;

    try {
      setIsLoading(true);
      const updatedLesson: Lesson = {
        ...reviewLesson,
        chapterId: reviewLesson.chapterId || reviewLesson.id,
        grade: 'Class 4',
        version: editingLesson ? (reviewLesson.version || 1) + 1 : (reviewLesson.version || 1),
        approvalStatus: asApproved ? 'approved' : 'draft',
        updatedAt: new Date().toISOString()
      };

      // 1. Persist to authoritative SQLite backend
      const backendRes = await approveLessonOnBackend(updatedLesson, asApproved ? 'approved' : 'draft');
      if (backendRes.success && backendRes.version) {
        updatedLesson.version = backendRes.version;
      } else if (!backendRes.success) {
        console.warn('Backend SQLite save notice:', backendRes.message);
      }

      // 2. Persist to IndexedDB
      await saveLesson(updatedLesson);

      setIsLoading(false);
      if (onLessonCreated) {
        onLessonCreated(updatedLesson);
      }
      onClose();

      // Navigation: Direct teacher to lesson player or teacher workspace, never dump on homepage
      if (launch) {
        navigate(`/lesson/${updatedLesson.id}`);
      } else if (window.location.pathname === '/' || window.location.pathname === '') {
        navigate('/teacher');
      }
    } catch (err: any) {
      setIsLoading(false);
      console.error('Failed to save lesson:', err);
      setErrorMessage(`Failed to save lesson: ${err.message || 'Storage error'}`);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-6 bg-[#0F1E1C]/85 animate-fadeIn">
      <div className="bg-[#20252C] w-full max-w-4xl rounded-2xl border border-[#3D4652] shadow-editorial overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Header (Cohesive Deep Forest Header) */}
        <div className="px-6 py-4 border-b border-[#31544C] flex items-center justify-between bg-[#172D2A] text-[#F4EEDC]">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-[#B9A4E8] text-[#172D2A] flex items-center justify-center font-bold shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <h3 className="text-lg sm:text-xl font-serif font-semibold text-[#F4EEDC]">
                  {modalMode === 'review'
                    ? (language === 'ml' ? 'പാഠം അവലോകനം ചെയ്യുക' : 'Review & Customize Lesson')
                    : (language === 'ml' ? 'ഇന്ററാക്ടീവ് പാഠം നിർമ്മിക്കുക' : 'Create Interactive Lesson')}
                </h3>
                <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#203B35] text-[#9BC9AE] border border-[#31544C]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#9BC9AE]"></span>
                  100% Offline Engine
                </span>
              </div>
              <p className="text-xs text-[#C5C9C3] font-medium mt-0.5">
                {modalMode === 'review'
                  ? (language === 'ml' ? 'ക്ലാസ്സ് മുറിയിൽ പഠിപ്പിക്കുന്നതിന് മുൻപ് വിവരങ്ങൾ മാറ്റിയെഴുതാം' : 'Verify, edit concepts, vocabulary, and quiz before classroom launch')
                  : (language === 'ml' ? 'പാഠപുസ്തകത്തിൽ നിന്ന് സ്മാർട്ട്ബോർഡ് പാഠങ്ങളിലേക്ക്' : 'Transform Kerala SCERT textbook pages into visual lessons')}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-[#C5C9C3] hover:text-[#F4EEDC] hover:bg-[#203B35] transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 flex-1 bg-[#20252C] text-[#F4EEDC]">

          {/* MODE 1: GENERATING STATE */}
          {modalMode === 'generating' && (
            <div className="text-center py-16 space-y-5 animate-fadeIn">
              <div className="w-16 h-16 rounded-full bg-[#203B35] border border-[#31544C] text-[#9BC9AE] mx-auto flex items-center justify-center">
                <Loader2 className="w-8 h-8 animate-spin" />
              </div>
              <div>
                <h4 className="text-xl font-serif font-semibold text-[#F4EEDC]">
                  {language === 'ml' ? 'പാഠം രൂപകൽപ്പന ചെയ്യുന്നു...' : 'Structuring Interactive Lesson...'}
                </h4>
                <p className="text-sm text-[#C5C9C3] mt-2 max-w-md mx-auto">
                  {currentStep}
                </p>
              </div>
              <div className="p-4 bg-[#203B35] rounded-2xl max-w-md mx-auto text-xs sm:text-sm text-[#C5C9C3] border border-[#31544C]">
                <p className="font-bold text-[#EBCB78] mb-1">VAAYANA Pedagogical Pipeline:</p>
                <p>Aligning with Kerala SCERT curriculum • Formulating bilingual Malayalam/English concepts • Matching interactive smartboard manipulatives</p>
              </div>
            </div>
          )}

          {/* MODE 2: INPUT STATE */}
          {modalMode === 'input' && (
            <>
              {/* Error Banner if any */}
              {errorMessage && (
                <div className="p-3.5 rounded-xl bg-[#FBEAE4] border border-[#E99A83] text-[#172D2A] text-xs sm:text-sm flex items-start gap-2.5">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-[#9B3B22]" />
                  <div>
                    <span className="font-bold block mb-0.5">Generation Notice</span>
                    <span>{errorMessage}</span>
                  </div>
                </div>
              )}

              {/* Offline Status Banner */}
              <div className="p-3.5 rounded-xl bg-[#203B35] border border-[#31544C] text-[#F4EEDC] text-xs sm:text-sm flex items-start gap-3">
                <Sparkles className="w-4 h-4 shrink-0 text-[#9BC9AE] mt-0.5" />
                <div>
                  <span className="font-bold text-[#9BC9AE] block">100% Local & Offline SCERT Engine Active</span>
                  <span className="text-[#C5C9C3]">
                    Textbook excerpts are processed entirely offline with strict SCERT curriculum alignment, Malayalam terminology, and smartboard activity linking. Zero cloud AI dependency.
                  </span>
                </div>
              </div>

              {/* Input Method Tabs */}
              <div className="flex p-1.5 bg-[#172D2A] border border-[#31544C] rounded-xl text-xs sm:text-sm font-bold gap-1">
                <button
                  onClick={() => setActiveInputTab('upload')}
                  className={`flex-1 py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer ${
                    activeInputTab === 'upload' ? 'bg-[#EBCB78] text-[#172D2A]' : 'text-[#C5C9C3] hover:text-[#F4EEDC] hover:bg-[#203B35]'
                  }`}
                >
                  <Upload className="w-4 h-4" />
                  <span>{language === 'ml' ? 'പി.ഡി.എഫ് / ചിത്രം അപ്‌ലോഡ്' : 'Upload PDF / Photo'}</span>
                </button>

                <button
                  onClick={() => setActiveInputTab('preset')}
                  className={`flex-1 py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer ${
                    activeInputTab === 'preset' ? 'bg-[#EBCB78] text-[#172D2A]' : 'text-[#C5C9C3] hover:text-[#F4EEDC] hover:bg-[#203B35]'
                  }`}
                >
                  <BookOpen className="w-4 h-4" />
                  <span>{language === 'ml' ? 'SCERT പാഠങ്ങൾ' : 'SCERT Presets'}</span>
                </button>

                <button
                  onClick={() => setActiveInputTab('text')}
                  className={`flex-1 py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer ${
                    activeInputTab === 'text' ? 'bg-[#EBCB78] text-[#172D2A]' : 'text-[#C5C9C3] hover:text-[#F4EEDC] hover:bg-[#203B35]'
                  }`}
                >
                  <FileText className="w-4 h-4" />
                  <span>{language === 'ml' ? 'ടെക്സ്റ്റ് നൽകുക' : 'Custom Excerpt'}</span>
                </button>
              </div>

              {/* Tab 1: Upload */}
              {activeInputTab === 'upload' && (
                <div className="space-y-4">
                  <div className="border-2 border-dashed border-[#CFC6B0] hover:border-[#172D2A] transition-colors rounded-2xl p-6 text-center surface-paper">
                    <input
                      type="file"
                      id="pdf-upload"
                      accept=".pdf,.png,.jpg,.jpeg,.webp"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                    <label htmlFor="pdf-upload" className="cursor-pointer flex flex-col items-center">
                      <div className="w-14 h-14 rounded-2xl bg-[#172D2A] text-[#EBCB78] flex items-center justify-center mb-3">
                        <Upload className="w-7 h-7" />
                      </div>
                      <span className="font-bold text-[#172D2A] text-sm sm:text-base">
                        {selectedFile ? selectedFile.name : (language === 'ml' ? 'പാഠപുസ്തക PDF അല്ലെങ്കിൽ ഫോട്ടോ തിരഞ്ഞെടുക്കുക' : 'Click to select textbook PDF or photo scan')}
                      </span>
                      <span className="text-xs text-[#4A5954] mt-1">
                        {language === 'ml' ? 'മലയാളം അല്ലെങ്കിൽ ഇംഗ്ലീഷ് SCERT പാഠപുസ്തകങ്ങൾ' : 'Extracts text with PyMuPDF digital engine & Malayalam OCR'}
                      </span>
                    </label>

                    {extractedSnippet && !documentAudit && (
                      <div className="mt-4 p-3 bg-[#EAE2CC] rounded-xl text-left border border-[#CFC6B0] text-xs text-[#172D2A] max-h-24 overflow-y-auto">
                        <div className="flex items-center justify-between font-bold text-[#172D2A] mb-1">
                          <span>Extracted Content Preview:</span>
                          <span className="text-xs font-normal text-[#4A5954]">{wordCount} words</span>
                        </div>
                        {extractedSnippet}
                      </div>
                    )}
                  </div>

                  {/* Document Audit Summary Card */}
                  {documentAudit && (
                    <div className="p-4 rounded-2xl bg-[#203B35] border border-[#31544C] space-y-3 text-[#F4EEDC]">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Layers className="w-4 h-4 text-[#9BC9AE]" />
                          <span className="text-xs sm:text-sm font-bold text-[#F4EEDC]">
                            {language === 'ml' ? 'പാഠപുസ്തക പരിശോധന (Document Audit)' : 'Textbook Document Audit'}
                          </span>
                        </div>
                        <span className="text-xs font-semibold text-[#C5C9C3]">
                          {documentAudit.totalPages} {documentAudit.totalPages === 1 ? 'Page' : 'Total Pages'}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                        <div className="p-2.5 rounded-xl bg-[#172D2A] border border-[#31544C]">
                          <span className="text-[#C5C9C3] text-xs block font-medium">Textbook Size</span>
                          <span className="font-bold text-[#F4EEDC]">{documentAudit.totalPages} Total Pages</span>
                        </div>
                        <div className="p-2.5 rounded-xl bg-[#172D2A] border border-[#31544C]">
                          <span className="text-[#C5C9C3] text-xs block font-medium">Digital Text</span>
                          <span className="font-bold text-[#9BC9AE]">
                            {documentAudit.pagesWithDigitalText ?? documentAudit.pagesWithText} Pages
                          </span>
                        </div>
                        <div className="p-2.5 rounded-xl bg-[#172D2A] border border-[#31544C]">
                          <span className="text-[#C5C9C3] text-xs block font-medium">Image / Diagrams</span>
                          <span className="font-bold text-[#B9A4E8]">
                            {documentAudit.pagesImageOnly ?? 0} Pages
                          </span>
                        </div>
                        <div className="p-2.5 rounded-xl bg-[#172D2A] border border-[#31544C]">
                          <span className="text-[#C5C9C3] text-xs block font-medium">Language</span>
                          <span className="font-bold text-[#EBCB78]">
                            {documentAudit.malayalamDetected ? 'മലയാളം (Malayalam)' : 'English'}
                          </span>
                        </div>
                      </div>

                      {(documentAudit.pagesImageOnly || 0) > 0 && (
                        <div className="text-xs text-[#F4EEDC] bg-[#172D2A] p-2.5 rounded-xl flex items-start gap-2 border border-[#31544C]">
                          <Info className="w-4 h-4 text-[#B9A4E8] shrink-0 mt-0.5" />
                          <div>
                            <span className="font-bold block">
                              {documentAudit.pagesImageOnly} page(s) contain embedded diagrams / illustrations (Pages {documentAudit.imageOnlyPageNumbers?.join(', ')}):
                            </span>
                            <span className="text-[#C5C9C3]">
                              These visual pages are fully indexed and accounted for. Text concepts will cite surrounding chapter sections while preserving page references.
                            </span>
                          </div>
                        </div>
                      )}

                      {(documentAudit.pagesUnprocessable || 0) > 0 && (
                        <div className="text-xs text-[#EBCB78] bg-[#172D2A] p-2 rounded-lg flex items-center gap-1.5 border border-[#EBCB78]/40">
                          <AlertTriangle className="w-3.5 h-3.5 text-[#EBCB78] shrink-0" />
                          <span>
                            {documentAudit.pagesUnprocessable} page(s) are blank or unprocessable (Pages {documentAudit.unprocessedPageNumbers?.join(', ')}).
                          </span>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Chapter & Page Range Selector */}
                  {documentAudit && documentAudit.totalPages > 1 && (
                    <div className="p-4 rounded-2xl surface-paper border border-[#CFC6B0] text-[#172D2A] space-y-3">
                      <div className="flex items-center justify-between">
                        <label className="text-xs sm:text-sm font-bold text-[#172D2A] flex items-center gap-1.5">
                          <BookMarked className="w-4 h-4 text-[#203B35]" />
                          <span>{language === 'ml' ? 'അധ്യായം / പേജ് പരിധി തിരഞ്ഞെടുക്കുക' : 'Select Chapter or Page Range'}</span>
                        </label>
                        <span className="text-xs text-[#4A5954] font-medium">
                          {detectedChapters.length} chapter(s) detected
                        </span>
                      </div>

                      {detectedChapters.length > 0 && (
                        <div>
                          <label className="block text-xs font-semibold text-[#4A5954] mb-1">
                            Detected Chapters:
                          </label>
                          <select
                            value={selectedChapterIdx}
                            onChange={(e) => handleChapterSelect(e.target.value)}
                            className="w-full p-2.5 rounded-xl border border-[#CFC6B0] bg-[#EAE2CC] text-xs font-semibold text-[#172D2A] focus:outline-none focus:ring-2 focus:ring-[#172D2A]"
                          >
                            {detectedChapters.map((ch, idx) => (
                              <option key={idx} value={idx}>
                                {ch.title} (Pages {ch.startPage}–{ch.endPage}, ~{ch.estimatedWordCount} words)
                              </option>
                            ))}
                            <option value="custom">— Custom Page Range —</option>
                          </select>
                        </div>
                      )}

                      <div className="grid grid-cols-2 gap-3 pt-1">
                        <div>
                          <label className="block text-xs font-semibold text-[#4A5954] mb-1">
                            Start Page:
                          </label>
                          <input
                            type="number"
                            min={1}
                            max={documentAudit.totalPages}
                            value={startPage}
                            onChange={(e) => handlePageRangeChange(parseInt(e.target.value, 10) || 1, endPage)}
                            className="w-full p-2 rounded-xl border border-[#CFC6B0] bg-[#EAE2CC] text-xs font-bold text-[#172D2A] focus:outline-none focus:ring-2 focus:ring-[#172D2A]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-[#4A5954] mb-1">
                            End Page:
                          </label>
                          <input
                            type="number"
                            min={startPage}
                            max={documentAudit.totalPages}
                            value={endPage}
                            onChange={(e) => handlePageRangeChange(startPage, parseInt(e.target.value, 10) || startPage)}
                            className="w-full p-2 rounded-xl border border-[#CFC6B0] bg-[#EAE2CC] text-xs font-bold text-[#172D2A] focus:outline-none focus:ring-2 focus:ring-[#172D2A]"
                          />
                        </div>
                      </div>

                      {/* Selected Range Stats & Preview Button */}
                      <div className="flex items-center justify-between pt-1">
                        <span className="text-xs text-[#4A5954]">
                          Selected Range: <strong className="text-[#172D2A]">Pages {startPage}–{endPage}</strong> ({chapterPreviewWords} words)
                        </span>
                        <button
                          type="button"
                          onClick={() => setShowPreviewDrawer(!showPreviewDrawer)}
                          className="text-xs text-[#172D2A] hover:underline font-bold flex items-center gap-1 cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>{showPreviewDrawer ? 'Hide Page Text' : 'Preview Page Text'}</span>
                        </button>
                      </div>

                      {isSelectedRangeBrief && (
                        <div className="p-2.5 rounded-xl bg-[#FDF4D9] border border-[#EBCB78] text-[#172D2A] text-xs flex items-center gap-2">
                          <AlertTriangle className="w-4 h-4 shrink-0 text-[#8A6914]" />
                          <span>
                            Selected pages contain only {chapterPreviewWords} words. Please choose a page range with substantive chapter content.
                          </span>
                        </div>
                      )}

                      {/* Collapsible Page Text Preview Drawer */}
                      {showPreviewDrawer && (
                        <div className="mt-2 p-3 bg-[#EAE2CC] rounded-xl border border-[#CFC6B0] text-xs text-[#172D2A] max-h-40 overflow-y-auto whitespace-pre-wrap font-mono leading-relaxed">
                          <div className="font-sans font-bold text-[#172D2A] text-xs mb-2 border-b border-[#CFC6B0] pb-1 flex justify-between">
                            <span>Text Extracted on Pages {startPage}–{endPage}:</span>
                            <span className="text-[#4A5954] font-normal">{chapterPreviewWords} words</span>
                          </div>
                          {chapterPreviewText || 'No text extracted for the selected page range.'}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* Tab 2: SCERT Presets */}
              {activeInputTab === 'preset' && (
                <div className="space-y-2.5">
                  <span className="text-xs font-bold text-[#C5C9C3] uppercase tracking-wider block">
                    {language === 'ml' ? 'മാതൃകാ പാഠങ്ങൾ തിരഞ്ഞെടുക്കുക' : 'Choose a Kerala Curriculum Chapter'}
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {KERALA_PRESETS.map((preset, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSelectPreset(preset)}
                        className={`p-3.5 rounded-xl border text-left text-xs transition-colors cursor-pointer ${
                          chapterTitle === preset.chapter
                            ? 'bg-[#E2F1E8] border-[#9BC9AE] text-[#172D2A] font-bold'
                            : 'surface-paper hover:bg-[#EAE2CC] border-[#CFC6B0] text-[#172D2A]'
                        }`}
                      >
                        <span className="font-bold block text-[#172D2A] text-sm">{preset.chapter}</span>
                        <span className="text-[#4A5954] mt-1 block">{preset.grade} • {preset.subject}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Tab 3: Text Input */}
              {activeInputTab === 'text' && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-[#F4EEDC]">
                      {language === 'ml' ? 'പാഠഭാഗത്തിന്റെ വിവരങ്ങൾ' : 'Paste textbook paragraphs or notes:'}
                    </label>
                    <span className="text-xs text-[#C5C9C3]">{wordCount} words</span>
                  </div>
                  <textarea
                    rows={4}
                    value={rawText}
                    onChange={(e) => setRawText(e.target.value)}
                    placeholder="Enter textbook passage or notes in English or Malayalam..."
                    className="w-full p-3.5 rounded-xl border border-[#CFC6B0] bg-[#F4EEDC] text-[#172D2A] placeholder:text-[#4A5954] text-sm focus:outline-none focus:ring-2 focus:ring-[#B9A4E8]"
                  />
                </div>
              )}

              {/* Source Sufficiency Warning Banner */}
              {isSourceBrief && (
                <div className="p-3 rounded-xl bg-[#FDF4D9] border border-[#EBCB78] text-[#172D2A] text-xs flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0 text-[#8A6914]" />
                  <span>
                    <strong>Brief excerpt ({wordCount} words):</strong> Uploading full textbook sections or adding more detail yields higher curriculum fidelity and richer concept explanations.
                  </span>
                </div>
              )}

              {/* SQLite Cache Hit Banner */}
              {cachedExistingLesson && (
                <div className="p-4 rounded-xl bg-[#203B35] border-2 border-[#9BC9AE] text-[#F4EEDC] space-y-3 animate-fadeIn">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#9BC9AE] shrink-0 mt-0.5" />
                      <div className="text-xs">
                        <p className="font-bold text-sm text-[#F4EEDC]">
                          {language === 'ml' ? 'ഈ അധ്യായത്തിന്റെ അംഗീകരിച്ച പാഠം ലഭ്യമാണ്!' : 'Approved Lesson Available for this Chapter/Pages!'}
                        </p>
                        <p className="text-[#C5C9C3] mt-0.5">
                          {language === 'ml' 
                            ? `പേജ് ${startPage}–${endPage} ഭാഗങ്ങൾക്കുള്ള വേർഷൻ ${cachedExistingLesson.version || 1} (${cachedExistingLesson.approvalStatus === 'approved' ? 'അംഗീകരിച്ചത്' : 'കരട്'}) സൂക്ഷിച്ചിട്ടുണ്ട്.`
                            : `A verified Version ${cachedExistingLesson.version || 1} (${cachedExistingLesson.approvalStatus || 'draft'}) for Pages ${startPage}–${endPage} is saved in the local database.`}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setReviewLesson(cachedExistingLesson);
                        setModalMode('review');
                      }}
                      className="px-4 py-2 rounded-xl bg-[#9BC9AE] hover:bg-[#88BCA0] text-[#172D2A] font-bold text-xs shrink-0 transition-colors cursor-pointer"
                    >
                      {language === 'ml' ? 'സേവ് ചെയ്ത പാഠം തുറക്കുക (0 API ചിലവ്)' : 'Open Saved Lesson (0 API Cost)'}
                    </button>
                  </div>

                  <div className="pt-2 border-t border-[#31544C] flex items-center justify-between text-xs text-[#C5C9C3]">
                    <label className="flex items-center gap-2 cursor-pointer font-medium">
                      <input
                        type="checkbox"
                        checked={forceRegenerate}
                        onChange={(e) => setForceRegenerate(e.target.checked)}
                        className="rounded border-[#9BC9AE]"
                      />
                      <span>Force Regenerate (Bypass local cache and re-analyze with Local SCERT Engine)</span>
                    </label>
                  </div>
                </div>
              )}

              {/* Metadata Selectors: Grade (Strictly Class 4), Subject (Strictly 3 subjects) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div>
                  <label className="block text-xs font-bold text-[#C5C9C3] mb-1.5">
                    {language === 'ml' ? 'ക്ലാസ്സ് (Class)' : 'Grade'}
                  </label>
                  <select
                    value={grade}
                    disabled
                    className="w-full p-3 rounded-xl border border-[#31544C] bg-[#172D2A] text-[#C5C9C3] text-sm font-bold focus:outline-none cursor-not-allowed"
                  >
                    <option value="Class 4">Class 4 (നാലാം ക്ലാസ്സ്) — Strictly Curated</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#C5C9C3] mb-1.5">
                    {language === 'ml' ? 'വിഷയം (Subject)' : 'Subject (Class 4 Only)'}
                  </label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value as Subject)}
                    className="w-full p-3 rounded-xl border border-[#CFC6B0] bg-[#F4EEDC] text-sm font-semibold text-[#172D2A] focus:ring-2 focus:ring-[#B9A4E8] focus:outline-none"
                  >
                    <option value="Mathematics">Mathematics (ഗണിതം)</option>
                    <option value="Environmental Studies">Environmental Studies (പരിസരപഠനം)</option>
                    <option value="English">English (ഇംഗ്ലീഷ്)</option>
                  </select>
                </div>
              </div>

              {/* Chapter Title Input */}
              <div>
                <label className="block text-xs font-bold text-[#C5C9C3] mb-1.5">
                  {language === 'ml' ? 'പാഠത്തിന്റെ പേര് (Chapter Name)' : 'Chapter Title'}
                </label>
                <input
                  type="text"
                  value={chapterTitle}
                  onChange={(e) => setChapterTitle(e.target.value)}
                  placeholder="e.g. വരകളും രൂപങ്ങളും / ബന്ധം കണ്ടെത്താം / അബാക്കസ്"
                  className="w-full p-3 rounded-xl border border-[#CFC6B0] bg-[#F4EEDC] text-[#172D2A] placeholder:text-[#4A5954] text-sm focus:outline-none focus:ring-2 focus:ring-[#B9A4E8]"
                />
              </div>
            </>
          )}

          {/* MODE 3: TEACHER REVIEW INTERFACE */}
          {modalMode === 'review' && reviewLesson && (
            <div className="space-y-4 animate-fadeIn">
              
              {/* Review Header Banner: Source Confidence & Generation Origin */}
              <div className="p-3.5 bg-[#203B35] border border-[#31544C] rounded-xl flex flex-wrap items-center justify-between gap-3 text-xs text-[#F4EEDC]">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-bold text-[#F4EEDC]">Source Fidelity:</span>
                  {reviewLesson.sourceAccuracyConfidence === 'high' ? (
                    <span className="px-2.5 py-0.5 rounded-full bg-[#172D2A] text-[#9BC9AE] border border-[#31544C] font-semibold flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> High Grounding
                    </span>
                  ) : reviewLesson.sourceAccuracyConfidence === 'medium' ? (
                    <span className="px-2.5 py-0.5 rounded-full bg-[#172D2A] text-[#B9A4E8] border border-[#31544C] font-semibold">
                      Medium (Supplemented)
                    </span>
                  ) : (
                    <span className="px-2.5 py-0.5 rounded-full bg-[#172D2A] text-[#EBCB78] border border-[#31544C] font-semibold flex items-center gap-1">
                      <AlertTriangle className="w-3 h-3" /> Short Source
                    </span>
                  )}
                  <span className="text-[#31544C]">|</span>
                  <span className="text-[#C5C9C3]">
                    Engine: <strong className="text-[#F4EEDC]">{reviewLesson.generatedBy === 'offline_engine' ? 'Local SCERT Engine' : 'SCERT Template'}</strong>
                  </span>
                </div>

                <div className="text-[#C5C9C3] font-medium">
                  {reviewLesson.grade} • {reviewLesson.subject}
                </div>
              </div>

              {/* Diagnostic Log if available */}
              {diagnosticLog && (
                <div className="p-3 bg-[#172D2A] border border-[#31544C] rounded-xl text-xs text-[#C5C9C3] flex flex-wrap items-center justify-between gap-2 animate-fadeIn">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-[#F4EEDC]">Pipeline Diagnostic:</span>
                    <span className="px-2 py-0.5 rounded-md bg-[#203B35] border border-[#31544C] text-xs font-semibold text-[#F4EEDC]">
                      Pages Analyzed: [{diagnosticLog.pagesAnalyzed.join(', ')}]
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-[#203B35] border border-[#31544C] text-xs font-semibold text-[#C5C9C3]">
                      {diagnosticLog.totalCharactersAnalyzed.toLocaleString()} Chars
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-[#203B35] border border-[#31544C] text-xs font-semibold text-[#9BC9AE]">
                      {diagnosticLog.conceptsRetained} Concepts Grounded
                    </span>
                  </div>
                  <span className="text-xs text-[#C5C9C3] font-mono">
                    {diagnosticLog.modelName}
                  </span>
                </div>
              )}

              {/* Generation Warnings if any */}
              {generationWarnings.length > 0 && (
                <div className="p-3 bg-[#FDF4D9] border border-[#EBCB78] rounded-xl text-xs text-[#172D2A] space-y-1">
                  {generationWarnings.map((warn, i) => (
                    <div key={i} className="flex items-start gap-1.5">
                      <Info className="w-3.5 h-3.5 shrink-0 text-[#8A6914] mt-0.5" />
                      <span>{warn}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Review Tabs */}
              <div className="flex border-b border-[#3D4652] gap-1.5 text-xs sm:text-sm font-bold overflow-x-auto pb-2.5">
                <button
                  onClick={() => setReviewTab('overview')}
                  className={`px-3.5 py-2 rounded-xl transition-colors whitespace-nowrap cursor-pointer ${
                    reviewTab === 'overview'
                      ? 'bg-[#EBCB78] text-[#172D2A]'
                      : 'text-[#C5C9C3] hover:text-[#F4EEDC] hover:bg-[#2B323B]'
                  }`}
                >
                  Overview & Unit
                </button>
                <button
                  onClick={() => setReviewTab('story')}
                  className={`px-3.5 py-2 rounded-xl transition-colors whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
                    reviewTab === 'story'
                      ? 'bg-[#EBCB78] text-[#172D2A]'
                      : 'text-[#C5C9C3] hover:text-[#F4EEDC] hover:bg-[#2B323B]'
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>{reviewLesson.subject === 'English' ? 'Story Content' : 'Slides / Story'}</span>
                  <span className={`px-1.5 py-0.2 rounded-full text-xs ${reviewTab === 'story' ? 'bg-[#172D2A]/15 text-[#172D2A]' : 'bg-[#172D2A] text-[#F4EEDC]'}`}>
                    {reviewLesson.subject === 'English'
                      ? (reviewLesson.readingSections?.length || reviewLesson.slides?.length || 0)
                      : (reviewLesson.slides?.length || 0)}
                  </span>
                </button>
                <button
                  onClick={() => setReviewTab('vocabulary')}
                  className={`px-3.5 py-2 rounded-xl transition-colors whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
                    reviewTab === 'vocabulary'
                      ? 'bg-[#EBCB78] text-[#172D2A]'
                      : 'text-[#C5C9C3] hover:text-[#F4EEDC] hover:bg-[#2B323B]'
                  }`}
                >
                  <span>Vocabulary</span>
                  <span className={`px-1.5 py-0.2 rounded-full text-xs ${reviewTab === 'vocabulary' ? 'bg-[#172D2A]/15 text-[#172D2A]' : 'bg-[#172D2A] text-[#F4EEDC]'}`}>
                    {reviewLesson.vocabulary?.length || 0}
                  </span>
                </button>
                {reviewLesson.subject !== 'English' && (
                  <>
                    <button
                      onClick={() => setReviewTab('concepts')}
                      className={`px-3.5 py-2 rounded-xl transition-colors whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
                        reviewTab === 'concepts'
                          ? 'bg-[#EBCB78] text-[#172D2A]'
                          : 'text-[#C5C9C3] hover:text-[#F4EEDC] hover:bg-[#2B323B]'
                      }`}
                    >
                      <span>Concepts</span>
                      <span className={`px-1.5 py-0.2 rounded-full text-xs ${reviewTab === 'concepts' ? 'bg-[#172D2A]/15 text-[#172D2A]' : 'bg-[#172D2A] text-[#F4EEDC]'}`}>
                        {reviewLesson.concepts?.length || 0}
                      </span>
                    </button>
                    <button
                      onClick={() => setReviewTab('activities')}
                      className={`px-3.5 py-2 rounded-xl transition-colors whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
                        reviewTab === 'activities'
                          ? 'bg-[#EBCB78] text-[#172D2A]'
                          : 'text-[#C5C9C3] hover:text-[#F4EEDC] hover:bg-[#2B323B]'
                      }`}
                    >
                      <Layers className="w-3.5 h-3.5" />
                      <span>Manipulatives</span>
                    </button>
                    <button
                      onClick={() => setReviewTab('quiz')}
                      className={`px-3.5 py-2 rounded-xl transition-colors whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
                        reviewTab === 'quiz'
                          ? 'bg-[#EBCB78] text-[#172D2A]'
                          : 'text-[#C5C9C3] hover:text-[#F4EEDC] hover:bg-[#2B323B]'
                      }`}
                    >
                      <HelpCircle className="w-3.5 h-3.5" />
                      <span>Quiz ({reviewLesson.quiz?.length || 0})</span>
                    </button>
                  </>
                )}
              </div>

              {/* TAB 1: OVERVIEW & METADATA */}
              {reviewTab === 'overview' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-[#C5C9C3] mb-1">
                        Title (English)
                      </label>
                      <input
                        type="text"
                        value={reviewLesson.titleEn}
                        onChange={(e) => setReviewLesson({ ...reviewLesson, titleEn: e.target.value })}
                        className="w-full p-2.5 rounded-xl border border-[#CFC6B0] bg-[#F4EEDC] text-sm font-semibold text-[#172D2A] focus:ring-2 focus:ring-[#B9A4E8] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#C5C9C3] mb-1">
                        Title (മലയാളം / Subtitle)
                      </label>
                      <input
                        type="text"
                        value={reviewLesson.titleMl}
                        onChange={(e) => setReviewLesson({ ...reviewLesson, titleMl: e.target.value })}
                        className="w-full p-2.5 rounded-xl border border-[#CFC6B0] bg-[#F4EEDC] text-sm font-malayalam font-semibold text-[#172D2A] focus:ring-2 focus:ring-[#B9A4E8] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Unit, Lesson Number, Lesson Type */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-[#C5C9C3] mb-1">
                        Unit / Chapter
                      </label>
                      <input
                        type="text"
                        value={reviewLesson.unit || reviewLesson.chapter || ''}
                        onChange={(e) => setReviewLesson({ ...reviewLesson, unit: e.target.value, chapter: e.target.value })}
                        placeholder="e.g. Delightful Bites"
                        className="w-full p-2.5 rounded-xl border border-[#CFC6B0] bg-[#F4EEDC] text-sm font-semibold text-[#172D2A] placeholder:text-[#4A5954] focus:ring-2 focus:ring-[#B9A4E8] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#C5C9C3] mb-1">
                        Lesson Number
                      </label>
                      <input
                        type="number"
                        min={1}
                        value={reviewLesson.lessonNumber || 1}
                        onChange={(e) => setReviewLesson({ ...reviewLesson, lessonNumber: parseInt(e.target.value, 10) || 1 })}
                        className="w-full p-2.5 rounded-xl border border-[#CFC6B0] bg-[#F4EEDC] text-sm font-semibold text-[#172D2A] focus:ring-2 focus:ring-[#B9A4E8] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#C5C9C3] mb-1">
                        Lesson Type
                      </label>
                      <select
                        value={reviewLesson.lessonType || 'Story'}
                        onChange={(e) => setReviewLesson({ ...reviewLesson, lessonType: e.target.value as any })}
                        className="w-full p-2.5 rounded-xl border border-[#CFC6B0] bg-[#F4EEDC] text-sm font-semibold text-[#172D2A] focus:ring-2 focus:ring-[#B9A4E8] focus:outline-none"
                      >
                        <option value="Story">Story</option>
                        <option value="Poem">Poem</option>
                        <option value="Activity">Activity</option>
                        <option value="Concept">Concept</option>
                      </select>
                    </div>
                  </div>

                  {/* Author / Poet Name */}
                  <div>
                    <label className="block text-xs font-bold text-[#C5C9C3] mb-1">
                      Author / Poet (Optional)
                    </label>
                    <input
                      type="text"
                      value={reviewLesson.author || ''}
                      onChange={(e) => setReviewLesson({ ...reviewLesson, author: e.target.value })}
                      placeholder="e.g. Gillian Craig"
                      className="w-full p-2.5 rounded-xl border border-[#CFC6B0] bg-[#F4EEDC] text-sm font-semibold text-[#172D2A] placeholder:text-[#4A5954] focus:ring-2 focus:ring-[#B9A4E8] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#C5C9C3] mb-1">
                      Description (English)
                    </label>
                    <textarea
                      rows={2}
                      value={reviewLesson.descriptionEn}
                      onChange={(e) => setReviewLesson({ ...reviewLesson, descriptionEn: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-[#CFC6B0] bg-[#F4EEDC] text-xs sm:text-sm text-[#172D2A] focus:ring-2 focus:ring-[#B9A4E8] focus:outline-none"
                    />
                  </div>

                  {/* Learning Objectives */}
                  <div className="p-4 bg-[#203B35] rounded-2xl border border-[#31544C]">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs sm:text-sm font-bold text-[#F4EEDC]">
                        Learning Objectives (പഠന ലക്ഷ്യങ്ങൾ)
                      </span>
                      <button
                        onClick={() => {
                          const newEn = [...(reviewLesson.learningObjectivesEn || []), 'New learning objective'];
                          const newMl = [...(reviewLesson.learningObjectivesMl || []), 'പുതിയ പഠന ലക്ഷ്യം'];
                          setReviewLesson({
                            ...reviewLesson,
                            learningObjectivesEn: newEn,
                            learningObjectivesMl: newMl
                          });
                        }}
                        className="text-xs text-[#EBCB78] font-bold flex items-center gap-1 hover:underline cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" /> Add Objective
                      </button>
                    </div>

                    <div className="space-y-2.5">
                      {(reviewLesson.learningObjectivesEn || []).map((objEn, idx) => (
                        <div key={idx} className="flex items-start gap-2.5 surface-paper p-3 rounded-xl border border-[#CFC6B0] text-xs">
                          <span className="font-bold text-[#4A5954] mt-1">{idx + 1}.</span>
                          <div className="flex-1 space-y-1">
                            <input
                              type="text"
                              value={objEn}
                              onChange={(e) => {
                                const newEn = [...(reviewLesson.learningObjectivesEn || [])];
                                newEn[idx] = e.target.value;
                                setReviewLesson({ ...reviewLesson, learningObjectivesEn: newEn });
                              }}
                              className="w-full text-xs sm:text-sm bg-transparent text-[#172D2A] font-semibold border-b border-transparent hover:border-[#CFC6B0] focus:border-[#172D2A] focus:outline-none"
                              placeholder="English objective"
                            />
                            <input
                              type="text"
                              value={(reviewLesson.learningObjectivesMl || [])[idx] || ''}
                              onChange={(e) => {
                                const newMl = [...(reviewLesson.learningObjectivesMl || [])];
                                newMl[idx] = e.target.value;
                                setReviewLesson({ ...reviewLesson, learningObjectivesMl: newMl });
                              }}
                              className="w-full text-xs bg-transparent font-malayalam text-[#4A5954] border-b border-transparent hover:border-[#CFC6B0] focus:border-[#172D2A] focus:outline-none"
                              placeholder="മലയാളം ലക്ഷ്യം"
                            />
                          </div>
                          <button
                            onClick={() => {
                              const newEn = (reviewLesson.learningObjectivesEn || []).filter((_, i) => i !== idx);
                              const newMl = (reviewLesson.learningObjectivesMl || []).filter((_, i) => i !== idx);
                              setReviewLesson({
                                ...reviewLesson,
                                learningObjectivesEn: newEn,
                                learningObjectivesMl: newMl
                              });
                            }}
                            className="p-1 text-[#4A5954] hover:text-[#9B3B22] transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 1B: STORY CONTENT / READING SECTIONS EDITOR */}
              {reviewTab === 'story' && (
                <div className="space-y-4">
                  {(reviewLesson.subject === 'English' || (reviewLesson.readingSections && reviewLesson.readingSections.length > 0)) ? (
                    <>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-[#C5C9C3]">
                          Edit ordered reading sections ({reviewLesson.lessonType === 'Poem' ? 'complete stanzas with line breaks' : 'one paragraph per reading section'}).
                        </span>
                      </div>

                      <div className="space-y-3">
                        {(reviewLesson.readingSections || []).map((sec, sIdx) => (
                          <div key={sec.id || sIdx} className="p-4 surface-paper rounded-2xl border border-[#CFC6B0] space-y-2.5 text-[#172D2A]">
                            <div className="flex items-center justify-between gap-2">
                              <div className="flex items-center gap-2 flex-1">
                                <span className="px-2.5 py-0.5 rounded-full bg-[#172D2A] text-[#EBCB78] text-xs font-bold">
                                  #{sIdx + 1}
                                </span>
                                <select
                                  value={sec.sectionType || 'paragraph'}
                                  onChange={(e) => {
                                    const next = [...(reviewLesson.readingSections || [])];
                                    next[sIdx] = { ...next[sIdx], sectionType: e.target.value as 'paragraph' | 'stanza' };
                                    setReviewLesson({ ...reviewLesson, readingSections: next });
                                  }}
                                  className="text-xs font-bold bg-[#EAE2CC] border border-[#CFC6B0] text-[#172D2A] rounded-lg px-2 py-1"
                                >
                                  <option value="paragraph">Paragraph</option>
                                  <option value="stanza">Stanza</option>
                                </select>
                                <input
                                  type="text"
                                  value={sec.title || ''}
                                  onChange={(e) => {
                                    const next = [...(reviewLesson.readingSections || [])];
                                    next[sIdx] = { ...next[sIdx], title: e.target.value };
                                    setReviewLesson({ ...reviewLesson, readingSections: next });
                                  }}
                                  placeholder={`Section ${sIdx + 1} label (optional)`}
                                  className="font-bold text-xs sm:text-sm bg-transparent text-[#172D2A] border-b border-[#CFC6B0] focus:border-[#172D2A] focus:outline-none flex-1 pb-0.5"
                                />
                              </div>

                              {(reviewLesson.readingSections || []).length > 1 && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    const next = (reviewLesson.readingSections || [])
                                      .filter((_, i) => i !== sIdx)
                                      .map((item, idx) => ({ ...item, order: idx + 1 }));
                                    setReviewLesson({ ...reviewLesson, readingSections: next });
                                  }}
                                  className="text-[#4A5954] hover:text-[#9B3B22] cursor-pointer p-1"
                                  title="Remove section"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              )}
                            </div>

                            <textarea
                              rows={sec.sectionType === 'stanza' ? 4 : 3}
                              value={sec.text}
                              onChange={(e) => {
                                const next = [...(reviewLesson.readingSections || [])];
                                next[sIdx] = { ...next[sIdx], text: e.target.value };
                                setReviewLesson({ ...reviewLesson, readingSections: next });
                              }}
                              className="w-full p-2.5 rounded-xl border border-[#CFC6B0] bg-[#EAE2CC] text-sm font-reading text-[#172D2A] leading-relaxed focus:ring-2 focus:ring-[#172D2A] focus:outline-none"
                            />
                          </div>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          const current = reviewLesson.readingSections || [];
                          const nextOrder = current.length + 1;
                          const newSec = {
                            id: `sec-${Date.now()}`,
                            order: nextOrder,
                            sectionType: (reviewLesson.lessonType === 'Poem' ? 'stanza' : 'paragraph') as 'paragraph' | 'stanza',
                            title: `${reviewLesson.lessonType === 'Poem' ? 'Stanza' : 'Paragraph'} ${nextOrder}`,
                            text: ''
                          };
                          setReviewLesson({
                            ...reviewLesson,
                            readingSections: [...current, newSec]
                          });
                        }}
                        className="w-full py-2.5 border-2 border-dashed border-[#31544C] rounded-xl text-xs font-bold text-[#F4EEDC] hover:border-[#9BC9AE] hover:text-[#9BC9AE] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Plus className="w-4 h-4" /> Add Reading Section
                      </button>
                    </>
                  ) : (
                    <>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-[#C5C9C3]">
                          Edit story sections and slides directly.
                        </span>
                      </div>

                      <div className="space-y-4">
                        {(reviewLesson.slides || []).map((slide, sIdx) => (
                          <div key={slide.id || sIdx} className="p-4 surface-paper rounded-2xl border border-[#CFC6B0] space-y-3 text-[#172D2A]">
                            <div className="flex items-center justify-between gap-2">
                              <input
                                type="text"
                                value={slide.titleEn}
                                onChange={(e) => {
                                  const nextSlides = [...(reviewLesson.slides || [])];
                                  nextSlides[sIdx] = { ...nextSlides[sIdx], titleEn: e.target.value };
                                  setReviewLesson({ ...reviewLesson, slides: nextSlides });
                                }}
                                placeholder={`Section ${sIdx + 1} Title`}
                                className="font-bold text-sm bg-transparent text-[#172D2A] border-b border-[#CFC6B0] focus:border-[#172D2A] focus:outline-none flex-1 pb-1"
                              />
                              {(reviewLesson.slides || []).length > 1 && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    const nextSlides = (reviewLesson.slides || []).filter((_, i) => i !== sIdx);
                                    setReviewLesson({ ...reviewLesson, slides: nextSlides });
                                  }}
                                  className="text-[#4A5954] hover:text-[#9B3B22] cursor-pointer p-1"
                                  title="Remove this section"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              )}
                            </div>

                            <textarea
                              rows={6}
                              value={slide.contentEn}
                              onChange={(e) => {
                                const nextSlides = [...(reviewLesson.slides || [])];
                                nextSlides[sIdx] = { ...nextSlides[sIdx], contentEn: e.target.value };
                                setReviewLesson({ ...reviewLesson, slides: nextSlides });
                              }}
                              className="w-full p-3 rounded-xl border border-[#CFC6B0] bg-[#EAE2CC] text-sm text-[#172D2A] leading-relaxed focus:ring-2 focus:ring-[#172D2A] focus:outline-none"
                            />
                          </div>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          const nextIdx = (reviewLesson.slides || []).length + 1;
                          const newSlide = {
                            id: `story-part-${Date.now()}`,
                            slideType: 'concept_intro' as const,
                            visualType: 'illustration' as const,
                            titleEn: `Part ${nextIdx}`,
                            titleMl: `Part ${nextIdx}`,
                            contentEn: '',
                            contentMl: ''
                          };
                          setReviewLesson({
                            ...reviewLesson,
                            slides: [...(reviewLesson.slides || []), newSlide]
                          });
                        }}
                        className="w-full py-2.5 border-2 border-dashed border-[#31544C] rounded-xl text-xs font-bold text-[#F4EEDC] hover:border-[#9BC9AE] hover:text-[#9BC9AE] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Plus className="w-4 h-4" /> Add Slide Section
                      </button>
                    </>
                  )}
                </div>
              )}

              {/* TAB 2: CONCEPTS */}
              {reviewTab === 'concepts' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#C5C9C3]">
                      Bilingual concept explanations tailored for Kerala school students
                    </span>
                    {aiStatus.aiAvailable && (
                      <button
                        onClick={() => handleRegenerate('concepts')}
                        disabled={regeneratingSection === 'concepts'}
                        className="text-xs text-[#EBCB78] font-bold flex items-center gap-1.5 hover:underline disabled:opacity-50 cursor-pointer"
                      >
                        <RefreshCw className={`w-3.5 h-3.5 ${regeneratingSection === 'concepts' ? 'animate-spin' : ''}`} />
                        Regenerate Concepts (Local Engine)
                      </button>
                    )}
                  </div>

                  <div className="space-y-3">
                    {(reviewLesson.concepts || []).map((concept, idx) => (
                      <div key={concept.id || idx} className="p-4 rounded-2xl surface-paper border border-[#CFC6B0] text-[#172D2A] space-y-2.5">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-[#172D2A]">Concept {idx + 1}</span>
                            {concept.sourcePage ? (
                              <span className="px-2 py-0.5 rounded-md bg-[#E2F1E8] text-[#172D2A] text-xs font-semibold border border-[#9BC9AE] flex items-center gap-1">
                                <BookOpen className="w-3 h-3 text-[#203B35]" />
                                <span>Page {concept.sourcePage}</span>
                              </span>
                            ) : null}
                          </div>
                          <button
                            onClick={() => {
                              const newConcepts = (reviewLesson.concepts || []).filter((_, i) => i !== idx);
                              setReviewLesson({ ...reviewLesson, concepts: newConcepts });
                            }}
                            className="text-[#4A5954] hover:text-[#9B3B22] cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          <input
                            type="text"
                            value={concept.titleEn}
                            onChange={(e) => {
                              const list = [...(reviewLesson.concepts || [])];
                              list[idx].titleEn = e.target.value;
                              setReviewLesson({ ...reviewLesson, concepts: list });
                            }}
                            placeholder="Title in English"
                            className="p-2 rounded-lg border border-[#CFC6B0] bg-[#EAE2CC] text-xs font-bold text-[#172D2A]"
                          />
                          <input
                            type="text"
                            value={concept.titleMl}
                            onChange={(e) => {
                              const list = [...(reviewLesson.concepts || [])];
                              list[idx].titleMl = e.target.value;
                              setReviewLesson({ ...reviewLesson, concepts: list });
                            }}
                            placeholder="തലക്കെട്ട് (മലയാളം)"
                            className="p-2 rounded-lg border border-[#CFC6B0] bg-[#EAE2CC] text-xs font-malayalam font-bold text-[#172D2A]"
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          <textarea
                            rows={2}
                            value={concept.explanationEn}
                            onChange={(e) => {
                              const list = [...(reviewLesson.concepts || [])];
                              list[idx].explanationEn = e.target.value;
                              setReviewLesson({ ...reviewLesson, concepts: list });
                            }}
                            placeholder="Explanation in English"
                            className="p-2 rounded-lg border border-[#CFC6B0] bg-[#EAE2CC] text-xs text-[#172D2A]"
                          />
                          <textarea
                            rows={2}
                            value={concept.explanationMl}
                            onChange={(e) => {
                              const list = [...(reviewLesson.concepts || [])];
                              list[idx].explanationMl = e.target.value;
                              setReviewLesson({ ...reviewLesson, concepts: list });
                            }}
                            placeholder="വിശദീകരണം (മലയാളം)"
                            className="p-2 rounded-lg border border-[#CFC6B0] bg-[#EAE2CC] text-xs font-malayalam text-[#172D2A]"
                          />
                        </div>

                        {/* Grounded Evidence Snippet / Quote */}
                        <div className="p-2.5 bg-[#FDF4D9] rounded-xl border border-[#EBCB78] text-xs text-[#172D2A] space-y-1">
                          <div className="flex items-center justify-between font-semibold text-[#172D2A] text-xs">
                            <span className="flex items-center gap-1">
                              <FileText className="w-3 h-3 text-[#8A6914]" /> Textbook Evidence Snippet:
                            </span>
                            {concept.sourcePage && (
                              <span className="text-xs text-[#4A5954] font-medium">Verified from Page {concept.sourcePage}</span>
                            )}
                          </div>
                          <textarea
                            rows={2}
                            value={concept.evidenceSnippet || ''}
                            onChange={(e) => {
                              const list = [...(reviewLesson.concepts || [])];
                              list[idx].evidenceSnippet = e.target.value;
                              setReviewLesson({ ...reviewLesson, concepts: list });
                            }}
                            placeholder="Exact supporting quote or sentence from the textbook..."
                            className="w-full bg-[#F4EEDC] p-2 rounded-lg border border-[#CFC6B0] text-xs text-[#172D2A] italic focus:outline-none focus:ring-1 focus:ring-[#172D2A]"
                          />
                        </div>

                        <div className="p-2 bg-[#EAE2CC] rounded-xl text-xs text-[#172D2A] flex items-start gap-2">
                          <span className="font-bold text-[#172D2A] shrink-0">Kerala Context:</span>
                          <input
                            type="text"
                            value={concept.realLifeExampleEn}
                            onChange={(e) => {
                              const list = [...(reviewLesson.concepts || [])];
                              list[idx].realLifeExampleEn = e.target.value;
                              setReviewLesson({ ...reviewLesson, concepts: list });
                            }}
                            placeholder="Real life example from Kerala surroundings"
                            className="w-full bg-transparent border-b border-transparent hover:border-[#CFC6B0] focus:outline-none text-xs text-[#172D2A]"
                          />
                        </div>
                      </div>
                    ))}

                    <button
                      onClick={() => {
                        const newC: ConceptItem = {
                          id: `c-${Date.now()}`,
                          titleEn: 'New Concept',
                          titleMl: 'പുതിയ ആശയം',
                          explanationEn: 'Explanation of concept',
                          explanationMl: 'ആശയത്തിന്റെ വിശദീകരണം',
                          realLifeExampleEn: 'Local Kerala example',
                          realLifeExampleMl: 'കേരളത്തിലെ ഉദാഹരണം',
                          suggestedVisual: 'Diagram'
                        };
                        setReviewLesson({
                          ...reviewLesson,
                          concepts: [...(reviewLesson.concepts || []), newC]
                        });
                      }}
                      className="w-full py-2.5 border-2 border-dashed border-[#31544C] rounded-xl text-xs font-bold text-[#F4EEDC] hover:text-[#9BC9AE] hover:border-[#9BC9AE] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Plus className="w-4 h-4" /> Add Concept
                    </button>
                  </div>
                </div>
              )}

              {/* TAB 3: VOCABULARY */}
              {reviewTab === 'vocabulary' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#C5C9C3]">
                      Bilingual glossary terms for language & subject reinforcement
                    </span>
                    {aiStatus.aiAvailable && (
                      <button
                        onClick={() => handleRegenerate('vocabulary')}
                        disabled={regeneratingSection === 'vocabulary'}
                        className="text-xs text-[#EBCB78] font-bold flex items-center gap-1.5 hover:underline disabled:opacity-50 cursor-pointer"
                      >
                        <RefreshCw className={`w-3.5 h-3.5 ${regeneratingSection === 'vocabulary' ? 'animate-spin' : ''}`} />
                        Regenerate Glossary (Local Engine)
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {(reviewLesson.vocabulary || []).map((voc, idx) => (
                      <div key={voc.id || idx} className="p-3.5 surface-paper rounded-2xl border border-[#CFC6B0] space-y-2 text-xs text-[#172D2A]">
                        <div className="flex items-start justify-between gap-2">
                          <div className="w-12 h-12 rounded-xl bg-[#172D2A] border border-[#31544C] p-1 shrink-0">
                            <VocabularyIllustration2D
                              visualKey={voc.suggestedVisual || voc.word}
                              word={voc.word}
                              className="w-full h-full"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-1.5">
                              <input
                                type="text"
                                value={voc.word}
                                onChange={(e) => {
                                  const list = [...(reviewLesson.vocabulary || [])];
                                  list[idx] = { ...list[idx], word: e.target.value };
                                  setReviewLesson({ ...reviewLesson, vocabulary: list });
                                }}
                                className="font-bold text-sm bg-transparent text-[#172D2A] border-b border-transparent hover:border-[#CFC6B0] focus:outline-none w-full"
                                placeholder="Word / പദം"
                              />
                              <button
                                type="button"
                                onClick={() => pronounceWord(voc.word)}
                                className="p-1.5 rounded-lg bg-[#172D2A] hover:bg-[#203B35] text-[#9BC9AE] transition-colors cursor-pointer shrink-0"
                                title="Listen to pronunciation"
                              >
                                <Volume2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            <select
                              value={voc.suggestedVisual || ''}
                              onChange={(e) => {
                                const list = [...(reviewLesson.vocabulary || [])];
                                list[idx] = { ...list[idx], suggestedVisual: e.target.value };
                                setReviewLesson({ ...reviewLesson, vocabulary: list });
                              }}
                              className="mt-1 text-xs text-[#172D2A] bg-[#EAE2CC] rounded px-1.5 py-0.5 border border-[#CFC6B0]"
                            >
                              <option value="">Auto Illustration</option>
                              <option value="aroma">Aroma (Soup Steam)</option>
                              <option value="cottage">Cottage (Small House)</option>
                              <option value="curiosity">Curiosity</option>
                              <option value="delicious">Delicious (Soup Bowl)</option>
                              <option value="exhausted">Exhausted</option>
                              <option value="fulfilling">Fulfilling (Meal)</option>
                              <option value="giggle">Giggle</option>
                              <option value="hum">Hum (Musical Notes)</option>
                              <option value="irritated">Irritated</option>
                              <option value="ordinary">Ordinary (Stone)</option>
                              <option value="peek">Peek (Open Door)</option>
                              <option value="sliced">Sliced (Vegetables)</option>
                              <option value="stir">Stir (Spoon & Pot)</option>
                              <option value="healthy">Healthy (Vitality)</option>
                              <option value="brush">Brush (Toothbrush & Tooth)</option>
                              <option value="bath">Bath (Bubbles & Clean)</option>
                              <option value="fresh">Fresh (Clean & Cool)</option>
                              <option value="wash_hands">Wash Hands / Between</option>
                              <option value="vegetables">Vegetables (Greens & Carrot)</option>
                              <option value="energy">Energy (Active Spark)</option>
                              <option value="console">Console (Raindrop Comfort)</option>
                              <option value="flutter">Flutter (Bird Wings)</option>
                              <option value="fur">Fur (Soft Cat Fur)</option>
                              <option value="pierce">Pierce (Light in Cloud)</option>
                              <option value="puddle">Puddle (Pool of Water)</option>
                              <option value="refreshing">Refreshing (Rain & Leaf)</option>
                              <option value="rumble">Rumble (Thunder Cloud)</option>
                              <option value="rustle">Rustle (Leaves & Wind)</option>
                              <option value="seep">Seep (Soil & Roots)</option>
                              <option value="shone">Shone (Bright Sun)</option>
                              <option value="sigh">Sigh (Relieved Breath)</option>
                              <option value="splash">Splash (Water Splash)</option>
                              <option value="splat">Splat (Drop on Surface)</option>
                              <option value="sunbeam">Sunbeam (Sun Rays)</option>
                              <option value="trickle">Trickle (Drop by Drop)</option>
                              <option value="vanish">Vanish (Fading Cloud)</option>
                              <option value="whee">Whee (Happy Raindrop)</option>
                            </select>
                          </div>
                          <button
                            onClick={() => {
                              const list = (reviewLesson.vocabulary || []).filter((_, i) => i !== idx);
                              setReviewLesson({ ...reviewLesson, vocabulary: list });
                            }}
                            className="text-[#4A5954] hover:text-[#9B3B22] cursor-pointer shrink-0"
                            title="Remove vocabulary word"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* Syllable Breakdown */}
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-xs text-[#4A5954] font-medium">Syllables:</span>
                          {syllabifyWord(voc.word).map((syl, sIdx) => (
                            <span key={sIdx} className="px-2 py-0.5 rounded bg-[#EFEAF9] text-[#172D2A] border border-[#C9BCEB] text-xs font-bold">
                              {syl}
                            </span>
                          ))}
                        </div>

                        <div className="space-y-1.5">
                          <div>
                            <span className="text-xs text-[#4A5954] block">Meaning:</span>
                            <input
                              type="text"
                              value={voc.meaningEn}
                              onChange={(e) => {
                                const list = [...(reviewLesson.vocabulary || [])];
                                list[idx] = { ...list[idx], meaningEn: e.target.value };
                                setReviewLesson({ ...reviewLesson, vocabulary: list });
                              }}
                              className="w-full bg-transparent text-[#172D2A] font-medium border-b border-[#CFC6B0] focus:border-[#172D2A] focus:outline-none py-0.5"
                            />
                          </div>
                          <div>
                            <span className="text-xs text-[#4A5954] block">മലയാളം അർത്ഥം (Optional):</span>
                            <input
                              type="text"
                              value={voc.meaningMl}
                              onChange={(e) => {
                                const list = [...(reviewLesson.vocabulary || [])];
                                list[idx] = { ...list[idx], meaningMl: e.target.value };
                                setReviewLesson({ ...reviewLesson, vocabulary: list });
                              }}
                              className="w-full bg-transparent font-malayalam text-[#172D2A] border-b border-[#CFC6B0] focus:border-[#172D2A] focus:outline-none py-0.5"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      const newV: VocabularyItem = {
                        id: `v-${Date.now()}`,
                        word: 'New Word',
                        meaningEn: 'Meaning',
                        meaningMl: '',
                        exampleEn: '',
                        exampleMl: ''
                      };
                      setReviewLesson({
                        ...reviewLesson,
                        vocabulary: [...(reviewLesson.vocabulary || []), newV]
                      });
                    }}
                    className="w-full py-2.5 border-2 border-dashed border-[#31544C] rounded-xl text-xs font-bold text-[#F4EEDC] hover:border-[#9BC9AE] hover:text-[#9BC9AE] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" /> Add Vocabulary Word
                  </button>
                </div>
              )}

              {/* TAB 4: INTERACTIVE ACTIVITIES (MANIPULATIVES) */}
              {reviewTab === 'activities' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#C5C9C3]">
                      VAAYANA interactive smartboard manipulatives linked to this chapter
                    </span>
                    {aiStatus.aiAvailable && (
                      <button
                        onClick={() => handleRegenerate('activities')}
                        disabled={regeneratingSection === 'activities'}
                        className="text-xs text-[#EBCB78] font-bold flex items-center gap-1.5 hover:underline disabled:opacity-50 cursor-pointer"
                      >
                        <RefreshCw className={`w-3.5 h-3.5 ${regeneratingSection === 'activities' ? 'animate-spin' : ''}`} />
                        Redetect Activities (Local Engine)
                      </button>
                    )}
                  </div>

                  {/* Activity Selection or Display */}
                  <div className="p-4 bg-[#203B35] rounded-2xl border border-[#31544C] space-y-3">
                    <span className="text-xs font-bold text-[#F4EEDC] block">
                      Assigned Interactive Manipulative:
                    </span>

                    {reviewLesson.activities && reviewLesson.activities.length > 0 ? (
                      reviewLesson.activities.map((act, idx) => (
                        <div key={idx} className="p-3.5 surface-paper rounded-xl border border-[#CFC6B0] text-[#172D2A] space-y-2">
                          <div className="flex items-center justify-between gap-2 flex-wrap">
                            <div className="flex items-center gap-2">
                              <span className="px-2.5 py-1 rounded-lg bg-[#172D2A] text-[#9BC9AE] font-bold text-xs uppercase">
                                {act.activityType?.replace('_', ' ')}
                              </span>
                              <span className="font-bold text-[#172D2A] text-sm">{act.titleEn}</span>
                            </div>

                            <select
                              value={act.activityType}
                              onChange={(e) => {
                                const list = [...(reviewLesson.activities || [])];
                                list[idx].activityType = e.target.value as any;
                                list[idx].activityModule = e.target.value;
                                setReviewLesson({ ...reviewLesson, activities: list });
                              }}
                              className="text-xs p-1.5 rounded-lg border border-[#CFC6B0] bg-[#EAE2CC] text-[#172D2A]"
                            >
                              <option value="fraction_playground">Fraction Playground (ഗണിതം)</option>
                              <option value="multiplication_visualizer">Multiplication Visualizer (ഗുണനം)</option>
                              <option value="bird_beak_matching">Bird Beak Matching Game (പക്ഷികൾ)</option>
                              <option value="water_cycle_explorer">Water Cycle Explorer (ജലചക്രം)</option>
                              <option value="visual_explanation">Visual Concept Card</option>
                            </select>
                          </div>

                          <p className="text-xs text-[#4A5954]">{act.instructionEn}</p>
                          <p className="text-xs font-malayalam text-[#4A5954]">{act.instructionMl}</p>
                        </div>
                      ))
                    ) : (
                      <div className="p-4 surface-paper rounded-xl border border-[#CFC6B0] text-center">
                        <p className="text-xs text-[#4A5954] mb-2">No specialized manipulative attached yet.</p>
                        <button
                          onClick={() => {
                            setReviewLesson({
                              ...reviewLesson,
                              activities: [
                                {
                                  titleEn: 'Interactive Smartboard Exercise',
                                  titleMl: 'ഇന്ററാക്ടീവ് സ്മാർട്ട്ബോർഡ് പ്രവർത്തനം',
                                  activityType: 'visual_explanation',
                                  learningObjectiveEn: 'Visual understanding and active engagement',
                                  learningObjectiveMl: 'ദൃശ്യപരമായ ധാരണയും പങ്കാളിത്തവും',
                                  instructionEn: 'Interact with visual manipulatives on the smartboard.',
                                  instructionMl: 'സ്മാർട്ട്ബോർഡിലെ ഉപകരണങ്ങൾ ഉപയോഗിക്കുക.'
                                }
                              ]
                            });
                          }}
                          className="px-4 py-2 bg-[#172D2A] hover:bg-[#203B35] text-[#F4EEDC] rounded-xl text-xs font-bold cursor-pointer"
                        >
                          Attach Manipulative
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* TAB 5: QUIZ */}
              {reviewTab === 'quiz' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#C5C9C3]">
                      Formative assessment questions with bilingual feedback
                    </span>
                    {aiStatus.aiAvailable && (
                      <button
                        onClick={() => handleRegenerate('quiz')}
                        disabled={regeneratingSection === 'quiz'}
                        className="text-xs text-[#EBCB78] font-bold flex items-center gap-1.5 hover:underline disabled:opacity-50 cursor-pointer"
                      >
                        <RefreshCw className={`w-3.5 h-3.5 ${regeneratingSection === 'quiz' ? 'animate-spin' : ''}`} />
                        Regenerate Quiz (Local Engine)
                      </button>
                    )}
                  </div>

                  <div className="space-y-3">
                    {(reviewLesson.quiz || []).map((q, idx) => (
                      <div key={q.id || idx} className="p-4 surface-paper rounded-2xl border border-[#CFC6B0] text-[#172D2A] space-y-2.5 text-xs">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-[#172D2A]">Question {idx + 1}</span>
                          <button
                            onClick={() => {
                              const list = (reviewLesson.quiz || []).filter((_, i) => i !== idx);
                              setReviewLesson({ ...reviewLesson, quiz: list });
                            }}
                            className="text-[#4A5954] hover:text-[#9B3B22] cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <input
                          type="text"
                          value={q.questionEn}
                          onChange={(e) => {
                            const list = [...(reviewLesson.quiz || [])];
                            list[idx].questionEn = e.target.value;
                            setReviewLesson({ ...reviewLesson, quiz: list });
                          }}
                          className="w-full p-2 rounded-lg border border-[#CFC6B0] bg-[#EAE2CC] font-semibold text-[#172D2A]"
                          placeholder="Question in English"
                        />
                        <input
                          type="text"
                          value={q.questionMl}
                          onChange={(e) => {
                            const list = [...(reviewLesson.quiz || [])];
                            list[idx].questionMl = e.target.value;
                            setReviewLesson({ ...reviewLesson, quiz: list });
                          }}
                          className="w-full p-2 rounded-lg border border-[#CFC6B0] bg-[#EAE2CC] font-malayalam font-semibold text-[#172D2A]"
                          placeholder="ചോദ്യം (മലയാളം)"
                        />

                        {/* Options */}
                        <div className="space-y-1.5 pt-1">
                          <span className="text-xs font-bold text-[#4A5954] block">
                            Options (Select correct index):
                          </span>
                          {q.optionsEn.map((opt, oIdx) => (
                            <div key={oIdx} className="flex items-center gap-2">
                              <input
                                type="radio"
                                name={`correct-${idx}`}
                                checked={q.correctIndex === oIdx}
                                onChange={() => {
                                  const list = [...(reviewLesson.quiz || [])];
                                  list[idx].correctIndex = oIdx;
                                  setReviewLesson({ ...reviewLesson, quiz: list });
                                }}
                                className="accent-[#172D2A]"
                              />
                              <input
                                type="text"
                                value={opt}
                                onChange={(e) => {
                                  const list = [...(reviewLesson.quiz || [])];
                                  list[idx].optionsEn[oIdx] = e.target.value;
                                  setReviewLesson({ ...reviewLesson, quiz: list });
                                }}
                                className="flex-1 p-1.5 rounded-lg border border-[#CFC6B0] bg-[#EAE2CC] text-xs text-[#172D2A]"
                              />
                            </div>
                          ))}
                        </div>

                        <div className="p-2.5 bg-[#EAE2CC] rounded-xl text-[#172D2A]">
                          <span className="font-bold text-xs text-[#172D2A] block mb-0.5">Explanation:</span>
                          <input
                            type="text"
                            value={q.explanationEn}
                            onChange={(e) => {
                              const list = [...(reviewLesson.quiz || [])];
                              list[idx].explanationEn = e.target.value;
                              setReviewLesson({ ...reviewLesson, quiz: list });
                            }}
                            className="w-full bg-transparent border-b border-transparent hover:border-[#CFC6B0] focus:outline-none text-xs text-[#172D2A]"
                          />
                        </div>
                      </div>
                    ))}

                    <button
                      onClick={() => {
                        const newQ: QuizQuestion = {
                          id: `q-${Date.now()}`,
                          type: 'multiple_choice',
                          questionEn: 'New Question',
                          questionMl: 'പുതിയ ചോദ്യം',
                          optionsEn: ['Option A', 'Option B', 'Option C', 'Option D'],
                          optionsMl: ['ഓപ്ഷൻ 1', 'ഓപ്ഷൻ 2', 'ഓപ്ഷൻ 3', 'ഓപ്ഷൻ 4'],
                          correctIndex: 0,
                          explanationEn: 'Explanation of correct answer.',
                          explanationMl: 'ശരിയായ ഉത്തരത്തിന്റെ വിവരണം.'
                        };
                        setReviewLesson({
                          ...reviewLesson,
                          quiz: [...(reviewLesson.quiz || []), newQ]
                        });
                      }}
                      className="w-full py-2.5 border-2 border-dashed border-[#31544C] rounded-xl text-xs font-bold text-[#F4EEDC] hover:text-[#9BC9AE] hover:border-[#9BC9AE] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Plus className="w-4 h-4" /> Add Question
                    </button>
                  </div>
                </div>
              )}

            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-[#31544C] bg-[#172D2A] flex items-center justify-between text-[#F4EEDC]">
          {modalMode === 'input' ? (
            <>
              <button
                onClick={onClose}
                disabled={isLoading}
                className="px-4 py-2 text-sm font-bold text-[#C5C9C3] hover:text-[#F4EEDC] cursor-pointer"
              >
                Cancel
              </button>

              <div className="flex items-center gap-2.5">
                {/* Secondary: Scaffold template if user wishes */}
                <button
                  onClick={() => handleGenerate(true)}
                  disabled={isLoading || !chapterTitle.trim()}
                  className="px-4 py-2.5 rounded-xl border border-[#31544C] bg-[#203B35] hover:bg-[#2B323B] text-[#F4EEDC] font-bold text-xs sm:text-sm transition-colors cursor-pointer"
                >
                  Create SCERT Template
                </button>

                {/* Primary: Generate lesson offline */}
                <button
                  onClick={() => handleGenerate(false)}
                  disabled={isLoading || !chapterTitle.trim()}
                  className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#EBCB78] hover:bg-[#E0BE64] disabled:opacity-40 text-[#172D2A] font-bold text-sm transition-colors cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-[#172D2A]" />
                  <span>
                    {language === 'ml' ? 'പാഠം തയ്യാറാക്കുക (Offline)' : 'Generate Lesson (Offline)'}
                  </span>
                </button>
              </div>
            </>
          ) : modalMode === 'review' ? (
            <>
              <button
                onClick={() => (editingLesson ? onClose() : setModalMode('input'))}
                className="px-4 py-2 text-xs sm:text-sm font-bold text-[#C5C9C3] hover:text-[#F4EEDC] cursor-pointer"
              >
                {editingLesson ? 'Cancel Edit' : 'Back to Source'}
              </button>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => handleSaveLesson(false, false)}
                  className="px-4 py-2.5 rounded-xl bg-[#20252C] border border-[#3D4652] hover:bg-[#2B323B] text-[#F4EEDC] font-bold text-xs transition-colors cursor-pointer"
                >
                  {language === 'ml' ? 'കരടായി സൂക്ഷിക്കുക' : 'Save as Draft'}
                </button>

                <button
                  onClick={() => handleSaveLesson(false, true)}
                  className="px-4 py-2.5 rounded-xl bg-[#203B35] hover:bg-[#284A42] text-[#9BC9AE] border border-[#9BC9AE]/40 font-bold text-xs transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#9BC9AE]" />
                  <span>{language === 'ml' ? 'ക്ലാസ്സിന് അംഗീകരിക്കുക' : 'Approve for Classroom'}</span>
                </button>

                <button
                  onClick={() => handleSaveLesson(true, true)}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#EBCB78] hover:bg-[#E0BE64] text-[#172D2A] font-bold text-xs sm:text-sm transition-colors cursor-pointer"
                >
                  <span>{language === 'ml' ? 'അംഗീകരിച്ച് ക്ലാസ്സ് തുറക്കുക' : 'Approve & Launch Classroom'}</span>
                  <ArrowRight className="w-4 h-4 text-[#172D2A]" />
                </button>
              </div>
            </>
          ) : null}
        </div>

      </div>
    </div>
  );
};
