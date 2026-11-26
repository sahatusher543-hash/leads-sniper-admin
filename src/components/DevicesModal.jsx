import React, { useState } from 'react';
import { X, Smartphone, Trash2, Clock } from 'lucide-react';
import { revokeDeviceFromLicense } from '../services/licenseService';

export default function DevicesModal({ isOpen, onClose, license, onDeviceRevoked }) {
  if (!isOpen || !license) return null;

  const [devices, setDevices] = useState(license.activatedDevices || []);
  const [revokingId, setRevokingId] = useState(null);

  const handleRevoke = async (deviceId) => {
    if (!confirm('আপনি কি এই ডিভাইসটি লাইসেন্স থেকে বিচ্ছিন্ন (Revoke) করতে চান? এতে করে এই ডিভাইসে স্ক্র্যাপার বন্ধ হয়ে যাবে এবং ১টি নতুন ডিভাইসের স্লট খালি হবে।')) {
      return;
    }
    setRevokingId(deviceId);
    try {
      const updated = await revokeDeviceFromLicense(license.key, deviceId);
      setDevices(updated);
      onDeviceRevoked();
    } catch (err) {
      alert('ডিভাইস রিমুভ করতে ব্যর্থ: ' + err.message);
    } finally {
      setRevokingId(null);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 dark:bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl transition-all">
        {/* Header */}
        <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-600/20 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-500/30">
              <Smartphone className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">কানেক্টেড ডিভাইস সমূহ (Active Devices)</h2>
              <p className="text-xs font-mono text-indigo-600 dark:text-indigo-400">{license.key}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Device List */}
        <div className="p-6 space-y-3 max-h-[70vh] overflow-y-auto">
          <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400 pb-2 border-b border-slate-200 dark:border-slate-800">
            <span>
              ব্যবহার হচ্ছে: <strong className="text-slate-900 dark:text-white">{devices.length}</strong> / <strong className="text-slate-900 dark:text-white">{license.maxDevices >= 99 ? 'Unlimited' : license.maxDevices}</strong> ডিভাইস
            </span>
            <span className="text-emerald-600 dark:text-emerald-400 font-medium">
              স্লট খালি: {Math.max(0, (license.maxDevices || 1) - devices.length)}
            </span>
          </div>

          {devices.length === 0 ? (
            <div className="py-10 text-center text-slate-400 dark:text-slate-500 space-y-2">
              <Smartphone className="w-10 h-10 text-slate-300 dark:text-slate-700 mx-auto" />
              <p className="text-sm font-medium text-slate-700 dark:text-slate-400">এখনও কোনো ডিভাইসে একটিভ করা হয়নি</p>
              <p className="text-xs text-slate-500">গ্রাহক ক্রোম এক্সটেনশনে এই লাইসেন্স কী বসালে এখানে ডিভাইস যোগ হবে।</p>
            </div>
          ) : (
            devices.map((dev, idx) => (
              <div
                key={dev.deviceId || idx}
                className="bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3"
              >
                <div className="space-y-1 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-semibold text-slate-900 dark:text-white text-xs">
                      {dev.name || 'Personal PC'}
                    </span>
                    {(() => {
                      const str = `${dev.name || ''} ${dev.platform || ''}`.toLowerCase();
                      if (str.includes('edge')) {
                        return <span className="px-2 py-0.5 rounded-md bg-cyan-50 dark:bg-cyan-950 text-cyan-600 dark:text-cyan-400 font-bold text-[10px] border border-cyan-200 dark:border-cyan-800/50">Microsoft Edge</span>;
                      }
                      if (str.includes('safari') && !str.includes('chrome')) {
                        return <span className="px-2 py-0.5 rounded-md bg-sky-50 dark:bg-sky-950 text-sky-600 dark:text-sky-400 font-bold text-[10px] border border-sky-200 dark:border-sky-800/50">Apple Safari</span>;
                      }
                      if (str.includes('brave')) {
                        return <span className="px-2 py-0.5 rounded-md bg-orange-50 dark:bg-orange-950 text-orange-600 dark:text-orange-400 font-bold text-[10px] border border-orange-200 dark:border-orange-800/50">Brave Browser</span>;
                      }
                      if (str.includes('opera')) {
                        return <span className="px-2 py-0.5 rounded-md bg-red-50 dark:bg-red-950 text-red-600 dark:text-red-400 font-bold text-[10px] border border-red-200 dark:border-red-800/50">Opera Browser</span>;
                      }
                      if (str.includes('desktop') || str.includes('electron') || str.includes('dsk')) {
                        return <span className="px-2 py-0.5 rounded-md bg-purple-50 dark:bg-purple-950 text-purple-600 dark:text-purple-400 font-bold text-[10px] border border-purple-200 dark:border-purple-800/50">Desktop App</span>;
                      }
                      return <span className="px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 font-bold text-[10px] border border-blue-200 dark:border-blue-800/50">Google Chrome</span>;
                    })()}
                    <span className="text-[10px] px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                      {dev.platform || 'Windows'}
                    </span>
                    {dev.extension && (
                      <span className="text-[10px] px-2 py-0.5 rounded-md bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                        {dev.extension}
                      </span>
                    )}
                  </div>

                  <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    ID: {dev.deviceId}
                  </div>

                  <div className="flex items-center gap-3 text-[10px] text-slate-500">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-slate-400 dark:text-slate-600" />
                      অ্যাক্টিভ: {dev.activatedAt ? new Date(dev.activatedAt).toLocaleDateString() : 'N/A'}
                    </span>
                    {dev.lastSeenAt && (
                      <span>সর্বশেষ দেখা: {new Date(dev.lastSeenAt).toLocaleDateString()}</span>
                    )}
                  </div>
                </div>

                <button
                  onClick={() => handleRevoke(dev.deviceId)}
                  disabled={revokingId === dev.deviceId}
                  title="এই ডিভাইসটি ডিসকানেক্ট করে স্লট খালি করুন"
                  className="px-2.5 py-1.5 text-xs text-red-600 dark:text-red-400 hover:text-white hover:bg-red-600 dark:hover:bg-red-900/60 border border-red-200 dark:border-red-800/60 rounded-lg flex items-center gap-1 transition-all disabled:opacity-50"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{revokingId === dev.deviceId ? '...' : 'Revoke'}</span>
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-700 dark:text-white bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 rounded-xl transition-all"
          >
            বন্ধ করুন
          </button>
        </div>
      </div>
    </div>
  );
}
