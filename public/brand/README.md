Compagnon TP — Brand assets

Fichiers disponibles et usage pour la Play Console / Android Studio :

- `tp_smart_icon_512.png` : icône 512×512 (Play Store)
- `tp_smart_icon.ico` : icône Windows (Tauri)
- `tp_smart_icon_ios_1024.png` : App Store / iOS asset
- `tp_smart_icon_mipmap-*.png` : Android mipmap sizes (mdpi, hdpi, xhdpi, xxhdpi, xxxhdpi)
- `tp_smart_splash_1280x720.jpg` et `tp_smart_splash_2732x2732.jpg` : splash / backgrounds
- `logo-compact.svg` et `splash-base.svg` : sources SVG, exporter en PNG si besoin

Guide rapide :
- Play Store : icône 512×512, feature graphic 1024×500 (générer depuis `splash-base.svg` si besoin), captures d'écran 6 images
- Android : copier les `mipmap-*.png` dans `android/app/src/main/res/mipmap-*/ic_launcher.png`
- iOS : utiliser les `tp_smart_icon_ios_*.png` pour l'AppIcon set
