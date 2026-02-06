import { useEffect, useState } from "react";
import "./App.css";

const features = [
  "نصب روی موبایل و دسکتاپ",
  "کارکرد آفلاین با Service Worker",
  "به‌روزرسانی خودکار نسخه‌ها",
  "قابلیت بسته‌بندی به APK با Capacitor"
];

export default function App() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  return (
    <div className="app">
      <header className="hero">
        <div className="badge">React + Vite + PWA</div>
        <h1>استارتر PWA فارسی</h1>
        <p>
          یک پروژه آماده برای ساخت PWA با React و Vite، همراه با تنظیمات
          Capacitor برای خروجی APK.
        </p>
        <div className={`status ${isOnline ? "online" : "offline"}`}>
          وضعیت اتصال: {isOnline ? "آنلاین" : "آفلاین"}
        </div>
      </header>

      <section className="card">
        <h2>چه چیزهایی آماده است؟</h2>
        <ul>
          {features.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="card">
        <h2>گام بعدی چیست؟</h2>
        <ol>
          <li>npm install</li>
          <li>npm run dev</li>
          <li>npm run build</li>
          <li>npm run cap:add:android</li>
          <li>npm run cap:sync</li>
        </ol>
      </section>
    </div>
  );
}
