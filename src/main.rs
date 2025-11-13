#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]
use tauri::{Manager};
use std::{fs, io::Write, process::{Command, Stdio}};
use serde::{Deserialize};

#[derive(Deserialize)]
struct RunArgs {
  node_id: String,
  script_text: String,
}

#[tauri::command]
fn run_node(window: tauri::Window, node_id: String, script_text: String) -> Result<String, String> {
  // write script to a temp file (.workflow/tmp/<node>.py)
  let tmp_dir = ".workflow/tmp";
  fs::create_dir_all(tmp_dir).map_err(|e| e.to_string())?;
  let script_path = format!("{tmp_dir}/{node}.py", node=node_id);
  fs::File::create(&script_path).map_err(|e| e.to_string())?
     .write_all(script_text.as_bytes()).map_err(|e| e.to_string())?;

  // spawn python
  let mut child = Command::new("python")
      .arg(&script_path)
      .stdout(Stdio::piped())
      .stderr(Stdio::piped())
      .spawn()
      .map_err(|e| format!("failed to spawn python: {e}"))?;

  let out = child.wait_with_output().map_err(|e| e.to_string())?;
  let stdout = String::from_utf8_lossy(&out.stdout).to_string();
  let stderr = String::from_utf8_lossy(&out.stderr).to_string();

  // stream logs to UI (optional)
  if !stdout.is_empty() { let _ = window.emit("run-log", stdout.clone()); }
  if !stderr.is_empty() { let _ = window.emit("run-log", stderr.clone()); }

  if out.status.success() {
    Ok(format!("node:{} finished", node_id))
  } else {
    Err(format!("node:{} failed: {}", node_id, stderr))
  }
}

fn main() {
  tauri::Builder::default()
    .invoke_handler(tauri::generate_handler![run_node])
    .run(tauri::generate_context!())
    .expect("error while running tauri application");
}
