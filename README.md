# Stav Portfolio Site

פרויקט React + Vite + Tailwind מוכן לפריסה, עם גלריית וידאו (Vimeo/MP4) ותצוגת תצוגה-מוקדמת בהובר (כ-3 שניות).

## הרצה מקומית
1. ודאי שמותקן Node.js (מומלץ 18+).
2. התקיני חבילות:
   ```bash
   npm install
   ```
3. הריצי פיתוח:
   ```bash
   npm run dev
   ```
   פתחי את הכתובת שמודפסת במסוף.

## פריסה ל-Vercel/Netlify
- Vercel: "Add New Project" → העלאת התיקייה הזו.
- Netlify: "Add New Site" → Deploy manually → גרירת תיקיית הפרויקט, או הפעלה של build ולאחר מכן העלאת תיקיית dist.

## הוספת סרטונים
ב-`src/Portfolio.jsx` ערכי את מערך `videos`. אפשר להוסיף:
- Vimeo: `type: 'vimeo', url: 'https://vimeo.com/...'`
- MP4 מקומי: `type: 'mp4', src: '/videos/...'` (צרי תיקיית `public/videos` והעלימי לשם את הקבצים).

