# Leads Sniper - Cloud License Management Portal

একটি আধুনিক, সুরক্ষিত ও রিয়েল-টাইম লাইসেন্স ম্যানেজমেন্ট অ্যাডমিন প্যানেল। এটি Google Firebase Firestore-এর সাথে সরাসরি সংযুক্ত এবং Vercel-এ ১-ক্লিকে ডিপ্লয় করার জন্য প্রস্তুত।

---

## 🚀 প্রধান সুবিধাসমূহ (Features)

1. **রিয়েল-টাইম ফায়ারবেস কানেকশন**: আপনার `chrome-extension-lead-sniper` ফায়ারবেস ফায়ারস্টোর ডাটাবেজের সাথে সরাসরি সিঙ্ক।
2. **৩টি এক্সটেনশন নিয়ন্ত্রণ**:
   - `Google Maps (Leads Sniper Pro)`
   - `Yellowpages Scraper Leads Sniper`
   - `Google Search SERP Scraper`
   - অথবা `3-in-1 All Access Bundle`
3. **লাইসেন্স তৈরি ও কাস্টমাইজেশন**:
   - সিঙ্গেল কী জেনারেটর (Customer Name, Email, Notes, Custom Prefix)।
   - বাল্ক কী জেনারেটর (একসাথে ৫, ১০, ২৫, ৫০, ১০০টি কী জেনারেশন)।
   - মেয়াদ নির্ধারণ: লাইফটাইম, ১ বছর, ৬ মাস, ৩ মাস, ১ মাস, ৭-দিনের ফ্রি ট্রায়াল, কাস্টম দিন।
   - ডিভাইস লিমিট: ১টি, ২টি, ৩টি, ৫টি, বা আনলিমিটেড পিসি।
4. **ডিভাইস ম্যানেজমেন্ট ও স্লট খালি করা**:
   - প্রতি লাইসেন্সে কোন কোন কম্পিউটার/ব্রাউজার চলছে তা দেখা যায়।
   - কোনো গ্রাহক কম্পিউটার পরিবর্তন বা উইন্ডোজ রি-ইন্সটল করলে অ্যাডমিন প্যানেল থেকে ১-ক্লিকে আগের পিসি **Revoke** করে নতুন পিসির জন্য স্লট খালি করা যায়।
5. **স্ট্যাটাস টগল ও লাইভ সাসপেনশন**:
   - যেকোনো লাইসেন্স তাত্ক্ষণিকভাবে `ACTIVE` থেকে `SUSPENDED` বা `REVOKED` করা যায়। সাসপেন্ড করলেই গ্রাহকের ক্রোম এক্সটেনশনে স্ক্র্যাপিং বন্ধ হয়ে যাবে।
6. **লাইসেন্স ভ্যালিডেশন সিমুলেটর**:
   - অ্যাডমিন প্যানেলেই যেকোনো কী বসিয়ে লাইভ টেস্ট করা যায় যে এক্সটেনশন কী রেসপন্স পাবে।
7. **CSV Export**:
   - সকল লাইসেন্স ডাটা ১-ক্লিকে এক্সেল/সিএসভি ফাইলে ডাউনলোড করা যায়।
8. **সিকিউর অ্যাডমিন গেট**:
   - ডিফল্ট মাস্টার পাসকোড: `leadsniper@admin2026`

---

## 🌐 GitHub ও Vercel-এ ডিপ্লয় করার নিয়ম (Deploy to Vercel via GitHub)

### ধাপ ১: GitHub-এ আপলোড করুন
1. [GitHub.com](https://github.com)-এ যান এবং সাইন ইন করুন।
2. ডানদিকের উপরে **"+"** আইকনে ক্লিক করে **"New repository"** সিলেক্ট করুন।
3. রিপোজিটরির নাম দিন, যেমন: `leads-sniper-license-panel`।
4. এটি **Private** বা **Public** রাখতে পারেন। এরপর **"Create repository"** বাটনে ক্লিক করুন।
5. আপনার এই `admin-panel` ফোল্ডারের ফাইলগুলো GitHub-এ আপলোড করুন (GitHub Desktop দিয়ে অথবা GitHub ওয়েব পেজে `uploading an existing file` ক্লিক করে সব ফাইল ড্র্যাগ অ্যান্ড ড্রপ করে দিন)।

### ধাপ ২: Vercel-এ ডিপ্লয় করুন
1. [Vercel.com](https://vercel.com)-এ যান এবং আপনার GitHub অ্যাকাউন্ট দিয়ে লগইন করুন।
2. ড্যাশবোর্ডে **"Add New..."** &gt; **"Project"** এ ক্লিক করুন।
3. আপনার তৈরি করা `leads-sniper-license-panel` রিপোজিটরির পাশে **"Import"** বাটনে ক্লিক করুন।
4. Vercel স্বয়ংক্রিয়ভাবে প্রজেক্টটিকে **Vite** হিসেবে শনাক্ত করবে।
5. সরাসরি **"Deploy"** বাটনে ক্লিক করুন!
6. মাত্র ১-২ মিনিটের মধ্যে আপনার ওয়েবসাইট লাইভ হয়ে যাবে এবং আপনি একটি ফ্রি ডোমেন পাবেন (যেমন: `leads-sniper-license-panel.vercel.app`)।

---

## 🔥 Firebase Firestore সিকিউরিটি রুলস (Security Rules)

Firebase Console-এ যান: **Firestore Database** &gt; **Rules** ট্যাবে নিচের রুলসটি পেস্ট করে **Publish** করুন:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /licenses/{licenseKey} {
      allow read: if true;
      allow write: if true;
    }
  }
}
```

---

## 💻 লোকাল কম্পিউটারে রান করার নিয়ম (Local Development)

```bash
cd admin-panel
npm install
npm run dev
```
ব্রাউজারে খুলুন: `http://localhost:3000`
মাস্টার পাসকোড: `leadsniper@admin2026`
