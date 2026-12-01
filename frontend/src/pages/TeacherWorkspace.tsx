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
      <div className="bg-[#203B35] border border-[#31544C] text-[#F4EEDC] rounded-2xl p-7 sm:p-10 shadow-editorial flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-3.5 max-w-xl">
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#172D2A] text-[#B9A4E8] text-xs font-bold border border-[#31544C]">
              <GraduationCap className="w-3.5 h-3.5 text-[#B9A4E8]" />
              <span>{language === 'ml' ? 'അധ്യാപക വേദി' : 'Teacher Studio'}</span>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#172D2A] text-[#9BC9AE] text-xs font-bold border border-[#31544C]">
              <span className="w-2 h-2 rounded-full bg-[#9BC9AE]"></span>
              <span>Offline Engine Active (100% Local)</span>
            </div>
          </div>

          <h1 className="text-3xl sm:text-4xl font-serif font-semibold tracking-tight text-[#F4EEDC]">
            {language === 'ml' ? 'സ്മാർട്ട് ക്ലാസ്സ് പാഠങ്ങൾ തയ്യാറാക്കാം' : 'Prepare Interactive Lessons'}
          </h1>
          <p className="text-[#C5C9C3] text-sm sm:text-base leading-relaxed">
            {language === 'ml'
              ? 'പാഠപുസ്തകങ്ങൾ അപ്‌ലോഡ് ചെയ്യുക, അല്ലെങ്കിൽ അധ്യാപന കുറിപ്പുകൾ നൽകി നിമിഷങ്ങൾക്കകം സംവേദനാത്മക പാഠങ്ങൾ നിർമ്മിക്കുക.'
              : 'Convert SCERT chapters into visual slide decks with dual-language audio and smartboard manipulatives.'}
          </p>
        </div>

        {/* Right side: Educational 2D Vignette & Actions */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
          <div className="w-24 h-24 hidden lg:flex items-center justify-center shrink-0 rounded-2xl bg-[#172D2A] border border-[#31544C] p-2">
            <LibraryArtwork2D className="w-full h-full" />
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <button
              onClick={() => {
                setEditingLesson(null);
                setIsModalOpen(true);
              }}
              className="flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-[#EBCB78] hover:bg-[#E0BE64] text-[#172D2A] font-bold text-sm sm:text-base transition-colors active:scale-95 cursor-pointer"
            >
              <Upload className="w-5 h-5 text-[#172D2A]" />
              <span>{t('uploadTextbook')}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Filter and Selection Strip */}
      <div className="bg-[#20252C] p-6 rounded-2xl border border-[#3D4652] shadow-editorial space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-[#F4EEDC] font-bold text-sm sm:text-base">
            <Filter className="w-4 h-4 text-[#9BC9AE]" />
            <span>{language === 'ml' ? 'പാഠങ്ങൾ തിരഞ്ഞെടുക്കുക' : 'Filter & Select Chapters'}</span>
          </div>
          <span className="text-xs sm:text-sm text-[#C5C9C3] font-medium">
            {filteredLessons.length} {language === 'ml' ? 'പാഠങ്ങൾ' : 'lessons available'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          
          {/* Search Input */}
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#C5C9C3]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('searchPlaceholder')}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#31544C] bg-[#172D2A] text-[#F4EEDC] placeholder:text-[#C5C9C3]/60 text-sm focus:outline-none focus:ring-2 focus:ring-[#B9A4E8]"
            />
          </div>

          {/* Grade Selector - Strictly Class 4 */}
          <div>
            <select
              value={selectedGrade}
              onChange={(e) => setSelectedGrade(e.target.value)}
              className="w-full p-3 rounded-xl border border-[#31544C] bg-[#172D2A] text-sm font-semibold text-[#F4EEDC] focus:outline-none focus:ring-2 focus:ring-[#B9A4E8] cursor-pointer"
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
              className="w-full p-3 rounded-xl border border-[#31544C] bg-[#172D2A] text-sm font-semibold text-[#F4EEDC] focus:outline-none focus:ring-2 focus:ring-[#B9A4E8] cursor-pointer"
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
          <h2 className="text-xl sm:text-2xl font-serif font-semibold text-[#F4EEDC]">
            {language === 'ml' ? 'ക്ലാസ്സ് 4 പാഠങ്ങൾ' : 'Class 4 Prepared Lessons'}
          </h2>
          <button
            onClick={() => {
              setEditingLesson(null);
              setIsModalOpen(true);
            }}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#20252C] hover:bg-[#2B323B] border border-[#3D4652] text-xs sm:text-sm font-bold text-[#9BC9AE] hover:text-[#F4EEDC] cursor-pointer transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>{language === 'ml' ? 'പുതിയ പാഠം ചേർക്കുക' : 'New Lesson'}</span>
          </button>
        </div>

        {filteredLessons.length === 0 ? (
          <div className="bg-[#203B35] p-12 rounded-2xl border border-dashed border-[#31544C] text-center space-y-4">
            <div className="w-24 h-24 mx-auto flex items-center justify-center rounded-2xl bg-[#172D2A] border border-[#31544C] p-2">
              <LibraryArtwork2D className="w-full h-full" />
            </div>
            <p className="text-[#C5C9C3] font-medium">{t('noLessonsFound')}</p>
            <button
              onClick={() => setIsModalOpen(true)}
              className="px-6 py-3 rounded-xl bg-[#EBCB78] hover:bg-[#E0BE64] text-[#172D2A] font-bold text-sm transition-colors active:scale-95 cursor-pointer"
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

              const badgeClass = isMath
                ? 'bg-[#172D2A] text-[#E99A83] border-[#E99A83]/45'
                : isEVS
                  ? 'bg-[#172D2A] text-[#9BC9AE] border-[#9BC9AE]/45'
                  : 'bg-[#172D2A] text-[#EBCB78] border-[#EBCB78]/45';
              const btnClass = isMath
                ? 'bg-[#E99A83] hover:bg-[#DE886F] text-[#172D2A]'
                : isEVS
                  ? 'bg-[#9BC9AE] hover:bg-[#88BCA0] text-[#172D2A]'
                  : 'bg-[#EBCB78] hover:bg-[#E0BE64] text-[#172D2A]';

              return (
                <motion.div
                  key={lesson.id}
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.2 }}
                  className="bg-[#203B35] rounded-2xl border border-[#31544C] shadow-editorial hover:border-[#9BC9AE] flex flex-col justify-between p-6 group transition-all"
                >
                  <div className="space-y-3.5">
                    {/* Header tags & Version */}
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2">
                        <span className={`px-3 py-1 rounded-full font-bold text-xs border ${badgeClass}`}>
                          {lesson.subject}
                        </span>
                        <span className="font-semibold text-[#C5C9C3]">
                          v{lesson.version || 1}
                        </span>
                      </div>

                      {/* Approval Status Badge */}
                      {isApproved ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#172D2A] text-[#9BC9AE] border border-[#9BC9AE]/40 font-bold text-xs">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#9BC9AE]" />
                          <span>Approved</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#172D2A] text-[#EBCB78] border border-[#EBCB78]/40 font-bold text-xs">
                          <Clock className="w-3.5 h-3.5 text-[#EBCB78]" />
                          <span>Draft WIP</span>
                        </span>
                      )}
                    </div>

                    {/* Lesson Title & Chapter */}
                    <div>
                      <h3 className={`text-xl font-serif font-semibold text-[#F4EEDC] group-hover:text-[#EBCB78] transition-colors line-clamp-2 ${language === 'ml' ? 'font-malayalam' : ''}`}>
                        {title}
                      </h3>
                      <p className="text-xs font-semibold text-[#9BC9AE] mt-1">
                        {lesson.unit ? `${lesson.unit}${lesson.lessonNumber ? ` • Lesson ${lesson.lessonNumber}` : ''}${lesson.lessonType ? ` • ${lesson.lessonType}` : ''}` : lesson.chapter}
                      </p>
                    </div>

                    <p className={`text-xs sm:text-sm text-[#C5C9C3] leading-relaxed line-clamp-2 ${language === 'ml' ? 'font-malayalam' : ''}`}>
                      {desc}
                    </p>

                    {/* Slide Count & Activities Badge */}
                    <div className="flex flex-wrap items-center gap-3 pt-3 text-xs font-semibold text-[#C5C9C3] border-t border-[#31544C]">
                      <span className="flex items-center gap-1.5 text-[#F4EEDC]">
                        <Layers className="w-3.5 h-3.5 text-[#B9A4E8]" />
                        {lesson.readingSections?.length || lesson.slides?.length || 0} {lesson.lessonType === 'Poem' ? 'Stanzas' : lesson.subject === 'English' ? 'Sections' : 'Slides'}
                      </span>
                      {lesson.subject === 'English' ? (
                        <span className="text-[#EBCB78]">• {lesson.vocabulary?.length || 0} Vocabulary Words</span>
                      ) : (
                        <>
                          {lesson.concepts && lesson.concepts.length > 0 && (
                            <span className="text-[#EBCB78]">• {lesson.concepts.length} Concepts</span>
                          )}
                          {lesson.quiz && lesson.quiz.length > 0 && (
                            <span className="text-[#9BC9AE]">• {lesson.quiz.length} Questions</span>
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
                        className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl ${btnClass} font-bold text-xs sm:text-sm transition-colors active:scale-95 cursor-pointer`}
                      >
                        <Tv className="w-4 h-4 text-[#172D2A]" />
                        <span>{language === 'ml' ? 'ക്ലാസ്സിൽ കാണിക്കുക' : 'Present in Classroom'}</span>
                      </button>

                      <button
                        onClick={() => {
                          setEditingLesson(lesson);
                          setIsModalOpen(true);
                        }}
                        className="p-3 rounded-xl bg-[#20252C] hover:bg-[#2B323B] text-[#F4EEDC] border border-[#3D4652] transition-colors cursor-pointer active:scale-95"
                        title="Edit Lesson Title, Story & Vocabulary"
                      >
                        <Edit3 className="w-4 h-4 text-[#B9A4E8]" />
                      </button>

                      <button
                        onClick={() => setConfirmDeleteId(confirmDeleteId === lesson.id ? null : lesson.id)}
                        className="p-3 rounded-xl bg-[#20252C] hover:bg-[#2B323B] text-[#C5C9C3] hover:text-[#E99A83] border border-[#3D4652] transition-colors cursor-pointer active:scale-95"
                        title="Remove Lesson"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    {confirmDeleteId === lesson.id && (
                      <div className="p-2.5 rounded-xl bg-[#172D2A] border border-[#E99A83]/50 flex items-center justify-between text-xs">
                        <span className="text-[#E99A83] font-bold">Remove this lesson?</span>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleDeleteLesson(lesson.id)}
                            className="px-2.5 py-1 rounded-lg bg-[#E99A83] hover:bg-[#DE886F] text-[#172D2A] font-bold cursor-pointer"
                          >
                            Confirm
                          </button>
                          <button
                            onClick={() => setConfirmDeleteId(null)}
                            className="text-[#C5C9C3] hover:text-[#F4EEDC] cursor-pointer"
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
