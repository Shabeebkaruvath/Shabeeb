import React, { useEffect, useState } from 'react';
import { useRegisterSW } from 'virtual:pwa-register/react';
import { RefreshCw, WifiOff, X, CheckCircle2 } from 'lucide-react';

export default function PWAStatus() {
  const [isOffline, setIsOffline] = useState(() =>
    typeof navigator !== 'undefined' ? !navigator.onLine : false
  );

  const {
    offlineReady: [offlineReady, setOfflineReady],
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    onRegisterError(error) {
      console.error('SW registration error:', error);
    },
  });

  useEffect(() => {
    const goOnline = () => setIsOffline(false);
    const goOffline = () => setIsOffline(true);
    window.addEventListener('online', goOnline);
    window.addEventListener('offline', goOffline);
    return () => {
      window.removeEventListener('online', goOnline);
      window.removeEventListener('offline', goOffline);
    };
  }, []);

  useEffect(() => {
    if (!offlineReady) return;
    const timer = setTimeout(() => setOfflineReady(false), 4500);
    return () => clearTimeout(timer);
  }, [offlineReady, setOfflineReady]);

  return (
    <>
      {isOffline && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-24 md:bottom-6 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-sm z-50 flex items-center gap-3 px-4 py-3 rounded-2xl bg-error-container text-on-error-container m3-elevation-2 text-sm font-medium"
        >
          <WifiOff className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>You&apos;re offline. Cached pages remain available.</span>
        </div>
      )}

      {needRefresh && (
        <div
          role="alert"
          className="fixed bottom-24 md:bottom-6 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-md z-50 flex items-center justify-between gap-4 pl-4 pr-2 py-2.5 rounded-xl bg-inverse-surface text-inverse-on-surface m3-elevation-3 text-sm"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <RefreshCw className="w-4 h-4 shrink-0 text-inverse-primary" aria-hidden="true" />
            <span className="truncate">A new version is available.</span>
          </div>
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => updateServiceWorker(true)}
              className="m3-state m3-focus px-3 py-1.5 rounded-full text-sm font-medium text-inverse-primary cursor-pointer"
            >
              <span>Refresh</span>
            </button>
            <button
              type="button"
              onClick={() => setNeedRefresh(false)}
              aria-label="Dismiss update notification"
              className="m3-state m3-focus p-1.5 rounded-full text-inverse-on-surface/80 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {!needRefresh && offlineReady && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-24 md:bottom-6 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-sm z-50 flex items-center justify-between gap-3 pl-4 pr-2 py-2.5 rounded-xl bg-inverse-surface text-inverse-on-surface m3-elevation-3 text-sm"
        >
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 shrink-0 text-inverse-primary" aria-hidden="true" />
            <span>App is ready to work offline.</span>
          </div>
          <button
            type="button"
            onClick={() => setOfflineReady(false)}
            aria-label="Dismiss notification"
            className="m3-state m3-focus p-1.5 rounded-full text-inverse-on-surface/80 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </>
  );
}
