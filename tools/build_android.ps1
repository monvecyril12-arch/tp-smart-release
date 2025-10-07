<#
Helper to build Android AAB using Capacitor + Android tooling.
Usage:
  .\build_android.ps1 -GradleArgs 'bundleRelease'
Notes:
- Requires Android SDK, Java, Gradle and Capacitor android platform added.
- This script only scaffolds commands; actual environment must be present.
#>
param(
  [string]$GradleArgs = 'bundleRelease'
)

Write-Host "Ensure Android SDK and Java are installed. Running Vite build first..."
npm run build

Write-Host "Copying web assets to Android project"
# ensure capacitor has been initialized and android platform added
npx cap copy android

Write-Host "Running gradle $GradleArgs"
cd android && ./gradlew $GradleArgs

Write-Host "Android build complete (check android/app/build/outputs)."
