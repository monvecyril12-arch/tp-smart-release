Prerequisites for building Compagnon TP (Windows)

1. Install Node.js (>=18) and npm.
2. Install Rust and Cargo: https://rustup.rs/
   - Ensure `rustup toolchain install stable` and `rustup default stable`.
3. Install Windows toolchain for Tauri:
   - Install Visual Studio 2022 with "Desktop development with C++" workload or build tools.
   - Install `cargo` and `mingw` if needed.
4. Run the following to build:

```powershell
# from project root
npm install
npm run build
npx @tauri-apps/cli@latest build
```

If you only want to run in dev (web + tauri):

```powershell
npm run dev
npx @tauri-apps/cli@latest dev
```
