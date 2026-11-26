import React from 'react';
import { X, BookOpen, CheckCircle, Globe, Shield, Copy } from 'lucide-react';

export default function SetupGuideModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const firestoreRules = `rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Licenses collection
    match /licenses/{licenseKey} {
      allow read, write: if true; 
    }
  }
}`;

  const copyRules = () => {
    navigator.clipboard.writeText(firestoreRules);
    alert('Firestore Security Rules কপি করা হয়েছে!');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 dark:bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl transition-all">
        {/* Header */}
        <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-amber-50 dark:bg-amber-600/20 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-500/30">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">সেটআপ ও ডিপ্লয়মেন্ট গাইড (Vercel & GitHub)</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">এই অ্যাডমিন প্যানেলটি ফ্রি-তে Vercel-এ লাইভ করার পূর্ণাঙ্গ নিয়ম</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto text-xs text-slate-700 dark:text-slate-300">
          {/* Step 1: GitHub & Vercel */}
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Globe className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <span>ধাপ ১: GitHub ও Vercel-এ ডিপ্লয় করার সহজ ধাপ</span>
            </h3>
            <p className="text-slate-600 dark:text-slate-400">
              এই <code className="bg-slate-100 dark:bg-slate-950 px-1.5 py-0.5 rounded text-indigo-700 dark:text-indigo-300">admin-panel</code> ফোল্ডারটি সরাসরি GitHub রিপোজিটরিতে আপলোড করে Vercel-এর সাথে কানেক্ট করলেই অটোমেটিক লাইভ হয়ে যাবে:
            </p>
            <div className="bg-slate-50 dark:bg-slate-950 p-3 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1 font-mono text-[11px] text-slate-700 dark:text-slate-300">
              <div>1. GitHub.com এ গিয়ে একটি নতুন Private বা Public রিপোজিটরি তৈরি করুন (যেমন: <code>leads-sniper-admin</code>)।</div>
              <div>2. আপনার এই <code>admin-panel</code> ফোল্ডারের ফাইলগুলো GitHub-এ আপলোড/পুশ করুন।</div>
              <div>3. <strong>Vercel.com</strong> এ লগইন করে <strong>"Add New Project"</strong> সিলেক্ট করুন এবং GitHub রিপোজিটরিটি ইম্পোর্ট করুন।</div>
              <div>4. Framework হিসেবে <strong>Vite</strong> সিলেক্ট থাকবে। <strong>"Deploy"</strong> বাটনে ক্লিক করুন। ২ মিনিটে আপনার লাইসেন্স ওয়েবসাইট লাইভ হয়ে যাবে!</div>
            </div>
          </div>

          {/* Step 2: Firestore Rules */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Shield className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>ধাপ ২: Firebase Firestore সিকিউরিটি রুলস</span>
              </h3>
              <button
                onClick={copyRules}
                className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-lg flex items-center gap-1 text-[11px] border border-slate-200 dark:border-slate-700"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>রুলস কপি করুন</span>
              </button>
            </div>
            <p className="text-slate-600 dark:text-slate-400">
              Firebase Console &gt; Firestore Database &gt; Rules ট্যাবে গিয়ে নিচের রুলসটি পেস্ট করে "Publish" করুন:
            </p>
            <pre className="bg-slate-50 dark:bg-slate-950 p-3 rounded-xl border border-slate-200 dark:border-slate-800 font-mono text-[11px] text-emerald-700 dark:text-emerald-300 overflow-x-auto">
              {firestoreRules}
            </pre>
          </div>

          {/* Step 3: Extensions Integration */}
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              <span>ধাপ ৩: এক্সটেনশনগুলোতে লাইসেন্স ভ্যালিডেশন কিভাবে কাজ করে</span>
            </h3>
            <div className="bg-slate-50 dark:bg-slate-950 p-3 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1.5 text-slate-700 dark:text-slate-300">
              <p>• ৩টি এক্সটেনশনেই (Google Maps, Yellowpages, Google Search SERP) ফায়ারবেস কানেকশন যুক্ত করা হয়েছে।</p>
              <p>• ইউজার এক্সটেনশন ওপেন করলে লাইসেন্স কী চাইবে। সঠিক ও সক্রিয় কী না দেওয়া পর্যন্ত স্ক্র্যাপিং শুরু করা যাবে না।</p>
              <p>• আপনি অ্যাডমিন প্যানেল থেকে কোনো লাইসেন্স <strong>Suspend</strong> বা <strong>Revoke</strong> করলে গ্রাহকের ক্রোম ব্রাউজারে এক্সটেনশন স্বয়ংক্রিয়ভাবে লক হয়ে যাবে।</p>
              <p>• গ্রাহক যদি নতুন কম্পিউটারে চালাতে চায় এবং স্লট শেষ হয়ে থাকে, আপনি এই অ্যাডমিন প্যানেলের <strong>Devices</strong> অপশন থেকে আগের কম্পিউটারটি Revoke করে দিলেই তিনি নতুন পিসিতে চালাতে পারবেন।</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl transition-all"
          >
            বুঝেছি, বন্ধ করুন
          </button>
        </div>
      </div>
    </div>
  );
}
