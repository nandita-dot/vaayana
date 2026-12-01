import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import {
  getAllLessons,
  deleteLesson,
  resetLessonsToDefault,
  exportLessonToJson,
  exportAllLessonsToJson,
  importLessonsFromJson
} from '../services/storage';
import { Lesson } from '../types';
import { LibraryArtwork2D } from '../components/illustrations/LibraryArtwork2D';
import { CALM_EASE } from '../animations/motionPresets';
import {
  Library,
  Trash2,
  RotateCcw,
  Download,
  Upload,
  Search,
  BookOpen,
  Tv,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

export const LibraryPage: React.FC = () => {
  const { language, t } = useLanguage();
  const navigate = useNavigate();

  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const fetchLessons = async () => {
    const list = await getAllLessons();
    setLessons(list);
  };

  useEffect(() => {
    fetchLessons();
  }, []);

  const handleDelete = async (id: string) => {
    try {
      await deleteLesson(id);
      setConfirmDeleteId(null);
      fetchLessons();
      showStatus(language === 'ml' ? 'പാഠം നീക്കം ചെയ്തു' : 'Lesson removed from library', 'success');
    } catch (err: any) {
      showStatus(err.message, 'error');
    }
  };

  const handleResetDefaults = async () => {
    if (window.confirm(language === 'ml' ? 'മാതൃകാ പാഠങ്ങളിലേക്ക് പുനഃസ്ഥാപിക്കണോ?' : 'Reset to default SCERT sample pack?')) {
      try {
        await resetLessonsToDefault();
        fetchLessons();
        showStatus(language === 'ml' ? 'മാതൃകാ പാഠങ്ങൾ പുനഃസ്ഥാപിച്ചു' : 'Restored SCERT sample lessons', 'success');
      } catch (err: any) {
        showStatus(err.message, 'error');
      }
    }
  };

  const showStatus = (text: string, type: 'success' | 'error') => {
    setStatusMessage({ text, type });
    setTimeout(() => setStatusMessage(null), 4500);
  };

  const handleExportAll = () => {
    try {
      const jsonStr = exportAllLessonsToJson(lessons);
      const blob = new Blob([jsonStr], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const dlAnchor = document.createElement('a');
      dlAnchor.href = url;
      dlAnchor.download = `vaayana-lessons-bundle-${new Date().toISOString().slice(0, 10)}.json`;
      dlAnchor.click();
      URL.revokeObjectURL(url);
      showStatus(language === 'ml' ? 'പാഠങ്ങൾ സേവ് ചെയ്തു' : 'Lessons exported successfully', 'success');
    } catch (err: any) {
      showStatus(`Export failed: ${err.message}`, 'error');
    }
  };

  const handleExportSingle = (lesson: Lesson, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      const jsonStr = exportLessonToJson(lesson);
      const blob = new Blob([jsonStr], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const dlAnchor = document.createElement('a');
      dlAnchor.href = url;
      const safeTitle = lesson.titleEn.toLowerCase().replace(/[^a-z0-9]/g, '-').slice(0, 30);
      dlAnchor.download = `vaayana-${safeTitle}-${lesson.id}.json`;
      dlAnchor.click();
      URL.revokeObjectURL(url);
      showStatus(`Exported ${lesson.titleEn}`, 'success');
    } catch (err: any) {
      showStatus(`Export failed: ${err.message}`, 'error');
    }
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = async (event) => {
        try {
          const jsonContent = event.target?.result as string;
          const { importedCount, errors } = await importLessonsFromJson(jsonContent);
          await fetchLessons();
          if (errors.length > 0) {
            showStatus(`Imported ${importedCount} lessons (${errors.length} warnings)`, 'success');
          } else {
            showStatus(language === 'ml' ? `${importedCount} പാഠങ്ങൾ വിജയകരമായി ചേർത്തു!` : `Imported ${importedCount} lessons successfully!`, 'success');
          }
        } catch (err: any) {
          showStatus(err.message, 'error');
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    }
  };

  const filtered = lessons.filter(l =>
    searchQuery === '' ||
    l.titleEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
    l.titleMl.toLowerCase().includes(searchQuery.toLowerCase()) ||
    l.chapter.toLowerCase().includes(searchQuery.toLowerCase()) ||
    l.subject.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8 py-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

      {/* Toast Status Notice */}
      {statusMessage && (
        <div className={`p-4 rounded-2xl flex items-center justify-between text-sm font-semibold shadow-editorial animate-fadeIn ${
          statusMessage.type === 'success'
            ? 'bg-[#203B35] text-[#9BC9AE] border border-[#9BC9AE]/40'
            : 'bg-[#20252C] text-[#E99A83] border border-[#E99A83]/50'
        }`}>
          <div className="flex items-center gap-2">
            {statusMessage.type === 'success' ? (
              <CheckCircle2 className="w-5 h-5 text-[#9BC9AE]" />
            ) : (
              <AlertCircle className="w-5 h-5 text-[#E99A83]" />
            )}
            <span>{statusMessage.text}</span>
          </div>
          <button onClick={() => setStatusMessage(null)} className="text-xs opacity-75 hover:opacity-100 cursor-pointer">Dismiss</button>
        </div>
      )}

      {/* Library Top Banner */}
      <div className="bg-[#203B35] p-6 sm:p-8 rounded-2xl border border-[#31544C] shadow-editorial flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <div className="w-20 h-20 hidden lg:flex items-center justify-center shrink-0 rounded-2xl bg-[#172D2A] border border-[#31544C] p-2">
            <LibraryArtwork2D className="w-full h-full" />
          </div>

          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <BookOpen className="w-6 h-6 text-[#EBCB78]" />
              <h1 className="text-2xl sm:text-3xl font-serif font-semibold text-[#F4EEDC]">
                {language === 'ml' ? 'ലോക്കൽ പാഠശാല ലൈബ്രറി' : 'Local Lesson Library'}
              </h1>
              <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-[#172D2A] text-[#9BC9AE] border border-[#31544C]">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#9BC9AE]" /> Offline Ready
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#C5C9C3] font-medium">
              {language === 'ml'
                ? 'നിങ്ങളുടെ ഉപകരണത്തിലെ SQLite & IndexedDB-ൽ സൂക്ഷിച്ച പാഠങ്ങൾ. ഇന്റർനെറ്റ് ഇല്ലാതെയും പ്രവർത്തിക്കും.'
                : 'Lessons stored locally in SQLite and browser IndexedDB. Fully accessible without internet.'}
            </p>
          </div>
        </div>

        {/* Action Controls: Export All, Import, Reset */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={handleExportAll}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#20252C] hover:bg-[#2B323B] text-[#F4EEDC] text-xs sm:text-sm font-bold border border-[#3D4652] transition-colors cursor-pointer active:scale-95"
            title="Download JSON backup of all saved lessons"
          >
            <Download className="w-4 h-4 text-[#9BC9AE]" />
            <span>{language === 'ml' ? 'ബാക്കപ്പ് എടുക്കുക' : 'Export All'}</span>
          </button>

          <label className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#20252C] hover:bg-[#2B323B] text-[#F4EEDC] text-xs sm:text-sm font-bold border border-[#3D4652] transition-colors cursor-pointer active:scale-95">
            <Upload className="w-4 h-4 text-[#B9A4E8]" />
            <span>{language === 'ml' ? 'പാഠങ്ങൾ ചേർക്കുക' : 'Import JSON'}</span>
            <input
              type="file"
              accept=".json"
              onChange={handleImportFile}
              className="hidden"
            />
          </label>

          <button
            onClick={handleResetDefaults}
            className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#172D2A] hover:bg-[#2B323B] text-[#C5C9C3] hover:text-[#E99A83] text-xs sm:text-sm font-semibold transition-colors border border-[#31544C] cursor-pointer"
            title="Reset to original SCERT sample pack"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset Samples</span>
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-[#C5C9C3]" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={t('searchPlaceholder')}
          className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-[#3D4652] bg-[#20252C] text-base text-[#F4EEDC] focus:outline-none focus:ring-2 focus:ring-[#B9A4E8] placeholder:text-[#C5C9C3]/60"
        />
      </div>

      {/* Lessons List */}
      <div className="space-y-4">
        {filtered.length === 0 ? (
          <div className="bg-[#203B35] p-12 rounded-2xl border border-dashed border-[#31544C] text-center space-y-4">
            <BookOpen className="w-12 h-12 text-[#9BC9AE] mx-auto" />
            <p className="text-[#C5C9C3] font-medium">{t('noLessonsFound')}</p>
            <button
              onClick={handleResetDefaults}
              className="px-6 py-3 rounded-xl bg-[#EBCB78] hover:bg-[#E0BE64] text-[#172D2A] font-bold text-sm cursor-pointer"
            >
              Restore SCERT Sample Pack
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((lesson) => {
              const title = language === 'ml' ? lesson.titleMl : lesson.titleEn;
              const desc = language === 'ml' ? lesson.descriptionMl : lesson.descriptionEn;
              const isDeleting = confirmDeleteId === lesson.id;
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
                  className="bg-[#203B35] rounded-2xl border border-[#31544C] shadow-editorial flex flex-col justify-between p-6 group hover:border-[#9BC9AE] transition-all"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className={`px-3 py-1 rounded-full font-bold text-xs border ${badgeClass}`}>
                        {lesson.subject}
                      </span>
                      <span className="font-semibold text-[#C5C9C3]">
                        v{lesson.version || 1} • {lesson.readingSections?.length || lesson.slides?.length || 0} {lesson.lessonType === 'Poem' ? 'Stanzas' : lesson.subject === 'English' ? 'Sections' : 'Slides'}
                      </span>
                    </div>

                    <h3 className={`text-xl font-serif font-semibold text-[#F4EEDC] line-clamp-2 ${language === 'ml' ? 'font-malayalam' : ''}`}>
                      {title}
                    </h3>

                    <p className={`text-xs sm:text-sm text-[#C5C9C3] line-clamp-2 leading-relaxed ${language === 'ml' ? 'font-malayalam' : ''}`}>
                      {desc}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-[#31544C] mt-4 space-y-3">
                    {/* Launch Button */}
                    <button
                      onClick={() => navigate(`/lesson/${lesson.id}`)}
                      className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl ${btnClass} font-bold text-xs sm:text-sm transition-colors active:scale-95 cursor-pointer`}
                    >
                      <Tv className="w-4 h-4 text-[#172D2A]" />
                      <span>{language === 'ml' ? 'ക്ലാസ്സിൽ അവതരിപ്പിക്കുക' : 'Launch Classroom'}</span>
                    </button>

                    {/* Secondary Actions */}
                    <div className="flex items-center justify-between text-xs text-[#C5C9C3] pt-1">
                      <button
                        onClick={(e) => handleExportSingle(lesson, e)}
                        className="flex items-center gap-1.5 hover:text-[#9BC9AE] font-bold transition-colors cursor-pointer"
                        title="Download JSON file for this lesson"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Export JSON</span>
                      </button>

                      {isDeleting ? (
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleDelete(lesson.id)}
                            className="px-3 py-1 rounded-lg bg-[#E99A83] text-[#172D2A] font-bold text-xs hover:bg-[#DE886F] cursor-pointer"
                          >
                            Confirm Delete
                          </button>
                          <button
                            onClick={() => setConfirmDeleteId(null)}
                            className="text-[#C5C9C3] hover:text-[#F4EEDC] text-xs cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => setConfirmDeleteId(lesson.id)}
                          className="flex items-center gap-1 hover:text-[#E99A83] font-bold transition-colors cursor-pointer"
                          title="Delete lesson from library"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Delete</span>
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

    </div>
  );
};

export default LibraryPage;
