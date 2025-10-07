// src-tauri/src/main.rs
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

fn main() {
  tauri::Builder::default()
    // plugin shell : permet d'ouvrir des liens externes si besoin
    .plugin(tauri_plugin_shell::init())
    .run(tauri::generate_context!())
    .expect("Erreur au lancement de TP Smart");
}
