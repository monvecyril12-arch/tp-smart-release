Build and copy installer (Windows)

Run the full build and copy the produced installer to your Desktop:

```powershell
npm run build:windows
```

This runs:
- `npm run build` (Vite build -> dist)
- `npx @tauri-apps/cli@latest build` (Tauri release build + bundle)
- `node ./scripts/copy_installer_to_desktop.js` (copies latest .exe/.msi from `src-tauri/target/release/bundle` to your Desktop)

If the script can't find an installer, ensure the Tauri build succeeded and check `src-tauri/target/release/bundle`.
