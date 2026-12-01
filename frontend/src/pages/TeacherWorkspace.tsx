import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { getAllLessons, deleteLesson, isUnwantedChapter } from '../services/storage';
import { checkAiStatus } from '../services/api';
import { Lesson, AiStatusResponse } from '../types';
import { UploadModal } from '../components/UploadModal';
import { LibraryArtwork2D } from '../components/illustrations/LibraryArtwork2D';
import { CALM_EASE } from '../animations/motionPresets';
import { 
  Upload, 
  Sparkles, 
  BookOpen, 
  Filter, 
  Tv, 
  Plus, 
  Search, 
  CheckCircle2, 
  Clock, 
  Layers, 
  Info,
  GraduationCap,
  Edit3,
  Trash2
} from 'lucide-react';

export const TeacherWorkspace: React.FC = () => {
  const { language, t } = useLanguage();
  const navigate = useNavigate();

  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingLesson, setEditingLesson] = useState<Lesson | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [selectedSubject, setSelectedSubject] = useState<string>('all');
  const [selectedGrade, setSelectedGrade] = useState<string>('Class 4');
  const [searchQuery, setSearchQuery] = useState('');
  const [aiStatus, setAiStatus] = useState<AiStatusResponse>({
    aiAvailable: false,
    model: 'offline_local',
    provider: 'Offline Local Pipeline'
  });

  const loadLessons = async () => {
    try {
      const list = await getAllLessons();
      setLessons(list.filter(l => !isUnwantedChapter(l)));
    } catch (e) {
      console.warn('Error loading lessons:', e);
    }
  };

  useEffect(() => {
    loadLessons();
    checkAiStatus().then(status => setAiStatus(status));
  }, []);

  const handleLessonCreated = () => {
    loadLessons();
  };

  const handleDeleteLesson = async (id: string) => {
    try {
      await deleteLesson(id);
      setConfirmDeleteId(null);
      await loadLessons();
    } catch (e) {
      console.warn('Delete lesson error:', e);
    }
  };

  const filteredLessons = lessons.filter(lesson => {
    const matchesSubject = selectedSubject === 'all' || lesson.subject === selectedSubject;
    const matchesGrade = selectedGrade === 'all' || lesson.grade === selectedGrade || !lesson.grade;
    const matchesSearch = searchQuery === '' || 
      lesson.titleEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lesson.titleMl.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lesson.chapter.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSubject && matchesGrade && matchesSearch;
  });

  return (
    <div className="space-y-10 py-6 sm:py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Workspace Header Banner */}
      <div className="bg-[#121630]/90 border border-violet-500/25 text-[#F1F4FF] rounded-4xl p-8 sm:p-10 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 backdrop-blur-xl">
        <div className="space-y-3.5 max-w-xl">
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-950/70 text-violet-300 text-xs font-bold border border-violet-500/30">
              <GraduationCap className="w-3.5 h-3.5 text-cyan-300" />
              <span>{language === 'ml' ? 'അധ്യാപക വേദി' : 'Teacher Studio'}</span>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/70 text-emerald-300 text-xs font-bold border border-emerald-500/40">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Offline Engine Active (100% Local)</span>
            </div>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
            {language === 'ml' ? 'സ്മാർട്ട് ക്ലാസ്സ് പാഠങ്ങൾ തയ്യാറാക്കാം' : 'Prepare Interactive Lessons'}
          </h1>
          <p className="text-indigo-200/80 text-sm sm:text-base leading-relaxed">
            {language === 'ml'
              ? 'പാഠപുസ്തകങ്ങൾ അപ്‌ലോഡ് ചെയ്യുക, അല്ലെങ്കിൽ അധ്യാപന കുറിപ്പുകൾ നൽകി നിമിഷങ്ങൾക്കകം സംവേദനാത്മക പാഠങ്ങൾ നിർമ്മിക്കുക.'
              : 'Convert SCERT chapters into visual slide decks with dual-language audio and smartboard manipulatives.'}
          </p>
        </div>

        {/* Right side: Educational 2D Vignette & Actions */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
          <div className="w-24 h-24 hidden lg:flex items-center justify-center shrink-0">
            <LibraryArtwork2D className="w-full h-full" />
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <button
              onClick={() => {
                setEditingLesson(null);
                setIsModalOpen(true);
              }}
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500 text-white font-black text-sm sm:text-base shadow-xl shadow-violet-950/80 transition-all hover:scale-105 active:scale-95 border border-cyan-400/40 cursor-pointer"
            >
              <Upload className="w-5 h-5 text-white" />
              <span>{t('uploadTextbook')}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Filter and Selection Strip */}
      <div className="bg-[#121630]/90 p-6 rounded-3xl border border-violet-500/25 shadow-xl space-y-4 backdrop-blur-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-white font-bold text-sm sm:text-base">
            <Filter className="w-4 h-4 text-cyan-300" />
            <span>{language === 'ml' ? 'പാഠങ്ങൾ തിരഞ്ഞെടുക്കുക' : 'Filter & Select Chapters'}</span>
          </div>
          <span className="text-xs text-indigo-300 font-medium">
            {filteredLessons.length} {language === 'ml' ? 'പാഠങ്ങൾ' : 'lessons available'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          
          {/* Search Input */}
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-indigo-300/60" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('searchPlaceholder')}
              className="w-full pl-10 pr-4 py-3 rounded-2xl border border-violet-500/25 bg-[#070A14] text-white placeholder:text-indigo-300/50 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400 shadow-inner"
            />
          </div>

          {/* Grade Selector - Strictly Class 4 */}
          <div>
            <select
              value={selectedGrade}
              onChange={(e) => setSelectedGrade(e.target.value)}
              className="w-full p-3 rounded-2xl border border-violet-500/25 bg-[#070A14] text-sm font-bold text-white focus:outline-none focus:ring-2 focus:ring-cyan-400 cursor-pointer"
            >
              <option value="Class 4">Class 4 (നാലാം ക്ലാസ്സ്)</option>
              <option value="all">All Class 4 Modules</option>
            </select>
          </div>

          {/* Subject Selector - Mathematics, EVS & English */}
          <div>
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="w-full p-3 rounded-2xl border border-violet-500/25 bg-[#070A14] text-sm font-bold text-white focus:outline-none focus:ring-2 focus:ring-cyan-400 cursor-pointer"
            >
              <option value="all">All Realms (എല്ലാ വിഷയങ്ങളും)</option>
              <option value="Mathematics">Mathematics (ഗണിതം)</option>
              <option value="Environmental Studies">Environmental Studies (പരിസരപഠനം)</option>
              <option value="English">English (ഇംഗ്ലീഷ്)</option>
            </select>
          </div>

        </div>
      </div>

      {/* Lesson Cards Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-black text-white">
            {language === 'ml' ? 'ക്ലാസ്സ് 4 പാഠങ്ങൾ' : 'Class 4 Prepared Lessons'}
          </h2>
          <button
            onClick={() => {
              setEditingLesson(null);
              setIsModalOpen(true);
            }}
            className="flex items-center gap-1.5 text-xs font-black text-cyan-300 hover:text-cyan-200 cursor-pointer transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{language === 'ml' ? 'പുതിയ പാഠം ചേർക്കുക' : 'New Lesson'}</span>
          </button>
        </div>

        {filteredLessons.length === 0 ? (
          <div className="bg-[#121630]/80 p-12 rounded-4xl border border-dashed border-violet-500/25 text-center space-y-4">
            <div className="w-24 h-24 mx-auto flex items-center justify-center">
              <LibraryArtwork2D className="w-full h-full" />
            </div>
            <p className="text-indigo-200 font-medium">{t('noLessonsFound')}</p>
            <button
              onClick={() => setIsModalOpen(true)}
              className="px-6 py-3 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-black text-sm shadow-lg transition-all active:scale-95 cursor-pointer"
            >
              {t('createLesson')}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredLessons.map((lesson) => {
              const title = language === 'ml' ? lesson.titleMl : lesson.titleEn;
              const desc = language === 'ml' ? lesson.descriptionMl : lesson.descriptionEn;
              const isApproved = lesson.approvalStatus === 'approved';
              const isMath = lesson.subject.toLowerCase().includes('math');
              const isEVS = lesson.subject.toLowerCase().includes('env') || lesson.subject.toLowerCase().includes('evs');

              const badgeClass = isMath ? 'bg-cyan-950/70 text-cyan-200 border-cyan-500/40' : isEVS ? 'bg-emerald-950/70 text-emerald-200 border-emerald-500/40' : 'bg-amber-950/70 text-amber-200 border-amber-500/40';
              const btnClass = isMath ? 'bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500' : isEVS ? 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500' : 'bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500';

              return (
                <motion.div
                  key={lesson.id}
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.2 }}
                  className="bg-gradient-to-b from-[#121630] to-[#0B1020] rounded-3xl border border-violet-500/25 shadow-xl hover:border-cyan-400/60 flex flex-col justify-between p-6 group transition-all backdrop-blur-xl"
                >
                  <div className="space-y-3.5">
                    {/* Header tags & Version */}
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <span className={`px-3 py-1 rounded-full font-black text-[11px] border ${badgeClass}`}>
                          {lesson.subject}
                        </span>
                        <span className="font-bold text-indigo-300/70">
                          v{lesson.version || 1}
                        </span>
                      </div>

                      {/* Approval Status Badge */}
                      {isApproved ? (
                        <span className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full bg-emerald-950/70 text-emerald-300 border border-emerald-500/40 font-extrabold text-[11px]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Approved</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full bg-amber-950/70 text-amber-300 border border-amber-500/40 font-extrabold text-[11px]">
                          <Clock className="w-3.5 h-3.5 text-amber-400" />
                          <span>Draft WIP</span>
                        </span>
                      )}
                    </div>

                    {/* Lesson Title & Chapter */}
                    <div>
                      <h3 className={`text-xl font-black text-white group-hover:text-cyan-300 transition-colors line-clamp-2 ${language === 'ml' ? 'font-malayalam' : ''}`}>
                        {title}
                      </h3>
                      <p className="text-xs font-bold text-indigo-300/80 mt-1">
                        {lesson.unit ? `${lesson.unit}${lesson.lessonNumber ? ` • Lesson ${lesson.lessonNumber}` : ''}${lesson.lessonType ? ` • ${lesson.lessonType}` : ''}` : lesson.chapter}
                      </p>
                    </div>

                    <p className={`text-xs text-indigo-200/75 leading-relaxed line-clamp-2 ${language === 'ml' ? 'font-malayalam' : ''}`}>
                      {desc}
                    </p>

                    {/* Slide Count & Activities Badge */}
                    <div className="flex items-center gap-3 pt-2 text-xs font-bold text-indigo-300/70 border-t border-violet-500/20">
                      <span className="flex items-center gap-1">
                        <Layers className="w-3.5 h-3.5 text-cyan-300" />
                        {lesson.readingSections?.length || lesson.slides?.length || 0} {lesson.lessonType === 'Poem' ? 'Stanzas' : lesson.subject === 'English' ? 'Sections' : 'Slides'}
                      </span>
                      {lesson.subject === 'English' ? (
                        <span className="text-amber-300">• {lesson.vocabulary?.length || 0} Vocabulary Words</span>
                      ) : (
                        <>
                          {lesson.concepts && lesson.concepts.length > 0 && (
                            <span className="text-amber-300">• {lesson.concepts.length} Concepts</span>
                          )}
                          {lesson.quiz && lesson.quiz.length > 0 && (
                            <span className="text-cyan-300">• {lesson.quiz.length} Questions</span>
                          )}
                        </>
                      )}
                    </div>
                  </div>

                  {/* Card Bottom Actions */}
                  <div className="pt-6 space-y-2.5">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => navigate(`/lesson/${lesson.id}`)}
                        className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-2xl ${btnClass} text-white font-black text-xs sm:text-sm shadow-lg transition-all active:scale-95 cursor-pointer`}
                      >
                        <Tv className="w-4 h-4 text-white" />
                        <span>{language === 'ml' ? 'ക്ലാസ്സിൽ കാണിക്കുക' : 'Present in Classroom'}</span>
                      </button>

                      <button
                        onClick={() => {
                          setEditingLesson(lesson);
                          setIsModalOpen(true);
                        }}
                        className="p-3 rounded-2xl bg-[#1A2044] hover:bg-violet-700 text-cyan-200 hover:text-white border border-violet-500/30 transition-all cursor-pointer active:scale-95"
                        title="Edit Lesson Title, Story & Vocabulary"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => setConfirmDeleteId(confirmDeleteId === lesson.id ? null : lesson.id)}
                        className="p-3 rounded-2xl bg-[#1A2044] hover:bg-rose-700 text-slate-300 hover:text-white border border-violet-500/30 transition-all cursor-pointer active:scale-95"
                        title="Remove Lesson"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    {confirmDeleteId === lesson.id && (
                      <div className="p-2.5 rounded-xl bg-rose-950/90 border border-rose-500/40 flex items-center justify-between text-xs">
                        <span className="text-rose-200 font-bold">Remove this lesson?</span>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleDeleteLesson(lesson.id)}
                            className="px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-black cursor-pointer"
                          >
                            Confirm
                          </button>
                          <button
                            onClick={() => setConfirmDeleteId(null)}
                            className="text-slate-300 hover:text-white cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* Upload & Edit Modal */}
      <UploadModal 
        isOpen={isModalOpen} 
        onClose={() => {
          setIsModalOpen(false);
          setEditingLesson(null);
        }}
        onLessonCreated={handleLessonCreated}
        editingLesson={editingLesson}
      />

    </div>
  );
};

export default TeacherWorkspace;
