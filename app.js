const API_BASE = "";
let mode = "upload";
const $ = id => document.getElementById(id);

document.querySelectorAll(".tab").forEach(button => {
  button.addEventListener("click", () => {
    mode = button.dataset.tab;
    document.querySelectorAll(".tab").forEach(item => item.classList.toggle("active", item === button));
    document.querySelectorAll(".panel").forEach(panel => panel.classList.toggle("active", panel.id === mode));
  });
});

$("file").addEventListener("change", () => {
  $("filename").textContent = $("file").files[0]?.name || "";
});

function showStatus(message) {
  $("status").textContent = message;
  $("status").classList.add("show");
}

$("start").addEventListener("click", async () => {
  const file = $("file").files[0];
  const url = $("source").value.trim();

  if (mode === "upload" && !file) return showStatus("Pilih file video terlebih dahulu.");
  if (mode === "url" && !(url.startsWith("http://") || url.startsWith("https://"))) {
    return showStatus("Masukkan URL video yang diawali http:// atau https://.");
  }

  showStatus(
    mode === "upload"
      ? "File sudah dipilih di perangkat, tetapi belum diunggah. Endpoint upload privat dan layanan FFmpeg cloud masih perlu diaktifkan."
      : "URL sudah dimasukkan, tetapi belum dikirim. Antrean pemrosesan dan layanan pengambil sumber yang sesuai izin masih perlu diaktifkan."
  );
});
