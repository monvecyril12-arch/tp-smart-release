Android build prerequisites

1. Install Java JDK (11+)
2. Install Android Studio and Android SDK (set ANDROID_HOME and add platform-tools to PATH)
3. From project root:

```powershell
npm run build
npx cap sync android
npx cap open android
```

To build an APK from Android Studio, use Build > Generate Signed Bundle / APK.
