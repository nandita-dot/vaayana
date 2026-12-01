import React, { useEffect, useState, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { 
  Download, 
  Sparkles, 
  RefreshCw, 
  CheckCircle2, 
  AlertCircle, 
  X, 
  ArrowUpCircle 
} from 'lucide-react';
import { UpdateState } from '../vite-env';

export const UpdateNotification: React.FC = () => {
  const [updateState, setUpdateState] = useState<UpdateState | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);
  const dismissTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearDismissTimer = () => {
    if (dismissTimerRef.current) {
      clearTimeout(dismissTimerRef.current);
      dismissTimerRef.current = null;
    }
  };

  useEffect(() => {
    // Only active in packaged desktop environment
    if (!window.vaayanaDesktop?.onUpdateStatusChange) {
      return;
    }

    // Fetch initial status on mount
    window.vaayanaDesktop.getUpdateStatus().then((state) => {
      if (state) {
        setUpdateState(state);
        if (state.status === 'available' || state.status === 'downloading' || state.status === 'downloaded') {
          setIsVisible(true);
        }
      }
    }).catch(() => {});

    // Subscribe to live status changes from main process
    const unsubscribe = window.vaayanaDesktop.onUpdateStatusChange((state) => {
      clearDismissTimer();
      setUpdateState(state);

      if (state.status === 'available') {
        if (!isDismissed || state.updateInfo?.version !== updateState?.updateInfo?.version) {
          setIsVisible(true);
          setIsDismissed(false);
        }
      } else if (state.status === 'downloading' || state.status === 'downloaded') {
        setIsVisible(true);
        setIsDismissed(false);
      } else if (state.status === 'checking') {
        // Only show checking notification if initiated by user click
        if (state.isUserInitiated) {
          setIsVisible(true);
        }
      } else if (state.status === 'not-available') {
        // Only show "up to date" notification if initiated by user click
        if (state.isUserInitiated) {
          setIsVisible(true);
          dismissTimerRef.current = setTimeout(() => {
            setIsVisible(false);
          }, 4000);
        } else {
          setIsVisible(false);
        }
      } else if (state.status === 'error') {
        // Only show error notification if user explicitly initiated check
        if (state.isUserInitiated) {
          setIsVisible(true);
        }
      }
    });

    return () => {
      clearDismissTimer();
      unsubscribe();
    };
  }, [isDismissed, updateState?.updateInfo?.version]);

  if (!window.vaayanaDesktop || !isVisible || !updateState) {
    return null;
  }

  const handleDownload = async () => {
    if (!window.vaayanaDesktop?.downloadUpdate) return;
    setActionLoading(true);
    try {
      await window.vaayanaDesktop.downloadUpdate();
    } finally {
      setActionLoading(false);
    }
  };

  const handleInstall = async () => {
    if (!window.vaayanaDesktop?.quitAndInstall) return;
    setActionLoading(true);
    try {
      await window.vaayanaDesktop.quitAndInstall();
    } finally {
      setActionLoading(false);
    }
  };

  const handleLater = async () => {
    clearDismissTimer();
    setIsVisible(false);
    setIsDismissed(true);
    if (window.vaayanaDesktop?.dismissUpdate && updateState.updateInfo?.version) {
      await window.vaayanaDesktop.dismissUpdate(updateState.updateInfo.version);
    }
  };

  const handleDismiss = () => {
    clearDismissTimer();
    setIsVisible(false);
  };

  const { status, updateInfo, progress, error, currentVersion } = updateState;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.95 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="fixed bottom-5 right-5 z-50 max-w-sm w-full bg-[#20252C] border border-[#31544C] rounded-2xl p-4 shadow-paper text-[#F4EEDC]"
        role="region"
        aria-label="Software Update Notification"
      >
        {/* Top Header / Close */}
        <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-[#3D4652]">
          <div className="flex items-center gap-2">
            <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-[#203B35] text-[#EBCB78] border border-[#31544C]">
              <Sparkles className="w-4 h-4" />
            </span>
            <span className="text-xs font-bold tracking-wider uppercase text-[#C5C9C3]">
              VAAYANA Desktop
            </span>
          </div>
          <button
            onClick={handleLater}
            className="text-[#C5C9C3] hover:text-[#F4EEDC] p-1.5 rounded-lg hover:bg-[#2B323B] transition-colors cursor-pointer"
            title="Dismiss / പിന്നീട്"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* State: Checking */}
        {status === 'checking' && (
          <div className="flex items-center gap-3 py-2">
            <RefreshCw className="w-5 h-5 text-[#9BC9AE] animate-spin" />
            <div>
              <p className="text-sm font-bold text-[#F4EEDC] font-malayalam">അപ്‌ഡേറ്റുകൾ പരിശോധിക്കുന്നു...</p>
              <p className="text-xs text-[#C5C9C3]">Checking for new releases...</p>
            </div>
          </div>
        )}

        {/* State: Up to date */}
        {status === 'not-available' && (
          <div className="flex items-center gap-3 py-2">
            <CheckCircle2 className="w-5 h-5 text-[#9BC9AE]" />
            <div>
              <p className="text-sm font-bold text-[#F4EEDC] font-malayalam">ആപ്പ് ഏറ്റവും പുതിയ പതിപ്പാണ്</p>
              <p className="text-xs text-[#C5C9C3]">VAAYANA is up to date (v{currentVersion})</p>
            </div>
          </div>
        )}

        {/* State: Update Available */}
        {status === 'available' && updateInfo && (
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-[#203B35] text-[#9BC9AE] mt-0.5 border border-[#31544C]">
                <ArrowUpCircle className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h4 className="text-sm font-extrabold text-[#F4EEDC] font-malayalam">പുതിയ പതിപ്പ് ലഭ്യമാണ്!</h4>
                  <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-[#203B35] text-[#9BC9AE] border border-[#31544C] font-mono">
                    v{updateInfo.version}
                  </span>
                </div>
                <p className="text-xs text-[#C5C9C3] mt-1">
                  A new version of VAAYANA is available with improvements for Class 4 lessons.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <button
                onClick={handleDownload}
                disabled={actionLoading}
                className="flex-1 flex items-center justify-center gap-2 py-2.5 px-3 bg-[#B9A4E8] hover:bg-[#C8B6F0] text-[#172D2A] text-xs font-extrabold rounded-xl transition-colors cursor-pointer disabled:opacity-50"
              >
                <Download className="w-3.5 h-3.5" />
                <span>ഡൗൺലോഡ് (Download)</span>
              </button>
              <button
                onClick={handleLater}
                className="py-2.5 px-3 bg-[#2B323B] hover:bg-[#353D48] border border-[#3D4652] text-[#F4EEDC] text-xs font-bold rounded-xl transition-colors cursor-pointer"
              >
                പിന്നീട് (Later)
              </button>
            </div>
          </div>
        )}

        {/* State: Downloading */}
        {status === 'downloading' && (
          <div className="space-y-3 py-1">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-[#F4EEDC] flex items-center gap-2 font-malayalam">
                <RefreshCw className="w-3.5 h-3.5 text-[#9BC9AE] animate-spin" />
                ഡൗൺലോഡ് ചെയ്യുന്നു...
              </span>
              <span className="font-mono text-[#9BC9AE] font-bold">
                {progress?.percent ?? 0}%
              </span>
            </div>

            <div className="w-full bg-[#172D2A] h-2.5 rounded-full overflow-hidden border border-[#31544C]">
              <motion.div
                className="bg-[#9BC9AE] h-full rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progress?.percent ?? 0}%` }}
                transition={{ ease: 'easeOut', duration: 0.3 }}
              />
            </div>

            <p className="text-xs text-[#C5C9C3] text-center">
              Downloading VAAYANA update in background...
            </p>
          </div>
        )}

        {/* State: Downloaded */}
        {status === 'downloaded' && updateInfo && (
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-[#203B35] text-[#9BC9AE] mt-0.5 border border-[#31544C]">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h4 className="text-sm font-extrabold text-[#F4EEDC] font-malayalam">അപ്‌ഡേറ്റ് തയ്യാറാണ്!</h4>
                  <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-[#203B35] text-[#9BC9AE] border border-[#31544C] font-mono">
                    v{updateInfo.version}
                  </span>
                </div>
                <p className="text-xs text-[#F4EEDC]/90 mt-1 font-malayalam">
                  പുതിയ ഫീച്ചറുകൾ ലഭ്യമാകാൻ ആപ്പ് പുനരാരംഭിക്കുക.
                </p>
                <p className="text-xs text-[#C5C9C3]">
                  Restart VAAYANA to complete installation.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <button
                onClick={handleInstall}
                disabled={actionLoading}
                className="flex-1 flex items-center justify-center gap-2 py-2.5 px-3 bg-[#9BC9AE] hover:bg-[#ACD3BC] text-[#172D2A] text-xs font-extrabold rounded-xl transition-colors cursor-pointer disabled:opacity-50"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>പുനരാരംഭിക്കുക (Restart)</span>
              </button>
              <button
                onClick={handleLater}
                className="py-2.5 px-3 bg-[#2B323B] hover:bg-[#353D48] border border-[#3D4652] text-[#F4EEDC] text-xs font-bold rounded-xl transition-colors cursor-pointer"
              >
                പിന്നീട് (Later)
              </button>
            </div>
          </div>
        )}

        {/* State: Error */}
        {status === 'error' && (
          <div className="space-y-2 py-1">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-[#E99A83]/15 text-[#E99A83] mt-0.5 border border-[#E99A83]/40">
                <AlertCircle className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-bold text-[#F4EEDC] font-malayalam">അപ്‌ഡേറ്റ് പരിശോധിക്കാൻ കഴിഞ്ഞില്ല</h4>
                <p className="text-xs text-[#C5C9C3] mt-0.5">
                  Unable to reach update server. Please check your internet connection.
                </p>
              </div>
            </div>
            <div className="flex justify-end pt-1">
              <button
                onClick={handleDismiss}
                className="py-1.5 px-3 bg-[#2B323B] hover:bg-[#353D48] border border-[#3D4652] text-[#F4EEDC] text-xs font-bold rounded-lg transition-colors cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
};
