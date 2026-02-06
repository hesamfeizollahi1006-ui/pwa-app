# استارتر PWA با React + Vite + Capacitor

این پروژه یک نمونه کامل برای ساخت Progressive Web App با React و Vite است که از `vite-plugin-pwa` برای Service Worker و مانيفست استفاده می‌کند. همچنین تنظیمات لازم برای بسته‌بندی اپ به APK با Capacitor آماده شده است.

## امکانات
- ثبت Service Worker و پشتیبانی آفلاین.
- فایل مانيفست و آیکون‌ها.
- وضعیت آنلاین/آفلاین در رابط کاربری.
- مسیر آماده برای خروجی APK با Capacitor.

## پیش‌نیازها
- Node.js نسخه 18 به بالا
- (برای APK) Android Studio + Android SDK

## نصب و اجرا
```bash
npm install
npm run dev
```

## ساخت نسخه PWA
```bash
npm run build
npm run preview
```

## مراحل بسته‌بندی APK با Capacitor
1. خروجی وب را بسازید:
   ```bash
   npm run build
   ```
2. پروژه اندروید را اضافه کنید:
   ```bash
   npm run cap:add:android
   ```
3. سینک فایل‌های وب با پروژه اندروید:
   ```bash
   npm run cap:sync
   ```
4. پروژه را در Android Studio باز کنید:
   ```bash
   npm run cap:open:android
   ```
5. در Android Studio:
   - منوی **Build > Build Bundle(s) / APK(s) > Build APK(s)** را انتخاب کنید.
   - فایل APK در مسیر `android/app/build/outputs/apk/` ایجاد می‌شود.

### ساخت APK ریلِیس (Release)
1. ساخت keystore:
   ```bash
   keytool -genkey -v -keystore pwa-release.keystore -alias pwa -keyalg RSA -keysize 2048 -validity 10000
   ```
2. keystore را در مسیر `android/app/` قرار دهید.
3. فایل `android/gradle.properties` را با مقادیر زیر به‌روزرسانی کنید:
   ```properties
   MYAPP_RELEASE_STORE_FILE=pwa-release.keystore
   MYAPP_RELEASE_KEY_ALIAS=pwa
   MYAPP_RELEASE_STORE_PASSWORD=رمز_کی‌استور
   MYAPP_RELEASE_KEY_PASSWORD=رمز_کلید
   ```
4. فایل `android/app/build.gradle` را برای امضای release تنظیم کنید:
   ```gradle
   signingConfigs {
       release {
           storeFile file(MYAPP_RELEASE_STORE_FILE)
           storePassword MYAPP_RELEASE_STORE_PASSWORD
           keyAlias MYAPP_RELEASE_KEY_ALIAS
           keyPassword MYAPP_RELEASE_KEY_PASSWORD
       }
   }
   buildTypes {
       release {
           signingConfig signingConfigs.release
           minifyEnabled false
           shrinkResources false
       }
   }
   ```
5. ساخت APK ریلِیس:
   ```bash
   cd android
   ./gradlew assembleRelease
   ```
   خروجی: `android/app/build/outputs/apk/release/app-release.apk`

## انتشار در بازار و مایکت
### پیش‌نیازهای مشترک
- ساخت حساب توسعه‌دهنده و پرداخت هزینه ثبت‌نام.
- تکمیل اطلاعات اپلیکیشن: عنوان، توضیحات، دسته‌بندی، سیاست حفظ حریم خصوصی.
- آماده‌سازی آیکون و اسکرین‌شات‌ها (معمولاً PNG با اندازه‌های استاندارد).
- ساخت نسخه Release امضا شده (APK یا AAB).

### بازار (Cafe Bazaar)
1. وارد پنل توسعه‌دهندگان بازار شوید.
2. روی **ثبت برنامه جدید** کلیک کنید.
3. اطلاعات اپ را وارد کرده و فایل APK امضا شده را آپلود کنید.
4. وضعیت انتشار را بررسی و بعد از تأیید، اپ منتشر می‌شود.

### مایکت (Myket)
1. وارد پنل توسعه‌دهندگان مایکت شوید.
2. گزینه **افزودن برنامه** را انتخاب کنید.
3. اطلاعات موردنیاز را وارد کرده و APK امضا شده را آپلود کنید.
4. بعد از بررسی، انتشار انجام می‌شود.

> پیشنهاد: قبل از انتشار، نسخه Release را روی دستگاه واقعی نصب و بررسی کنید تا مجوزها و عملکرد PWA درست باشد.

## نکات مهم PWA
- برای قابلیت نصب، باید از HTTPS استفاده کنید (به جز localhost).
- نسخه جدید Service Worker را با Refresh یا اجرای `cap:sync` منتشر کنید.
- برای تغییر آیکون‌ها، فایل‌های `public/icons` و تنظیمات مانيفست را به‌روزرسانی کنید.
