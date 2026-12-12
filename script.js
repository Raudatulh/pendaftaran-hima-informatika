const form = document.getElementById("registrationForm");
const successMessage = document.getElementById("successMessage");
const toast = document.getElementById("toast");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 3200);
}

const fields = ["nama", "nim", "email", "prodi", "alasan"];
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function setError(field, message) {
  const input = document.getElementById(field);
  const error = document.getElementById(`${field}Error`);
  input.classList.toggle("invalid", Boolean(message));
  error.textContent = message || "";
}

fields.forEach(field => {
  const input = document.getElementById(field);
  input.addEventListener("focus", () => input.classList.remove("invalid"));
  input.addEventListener("blur", () => {
    if (input.value.trim() === "") setError(field, "Bagian ini wajib diisi.");
    else if (field === "email" && !emailPattern.test(input.value.trim())) setError(field, "Masukkan alamat email yang valid.");
    else setError(field, "");
  });
  input.addEventListener("input", () => {
    if (input.value.trim() !== "" && (field !== "email" || emailPattern.test(input.value.trim()))) setError(field, "");
  });
});

form.addEventListener("submit", event => {
  event.preventDefault();
  let isValid = true;

  fields.forEach(field => {
    const input = document.getElementById(field);
    const value = input.value.trim();
    let message = "";
    if (!value) message = "Bagian ini wajib diisi.";
    else if (field === "email" && !emailPattern.test(value)) message = "Format email belum benar. Contoh: nama@email.com";
    else if (field === "nim" && !/^[0-9]+$/.test(value)) message = "NIM harus berupa angka.";
    setError(field, message);
    if (message) isValid = false;
  });

  const consent = document.getElementById("consent");
  document.getElementById("consentError").textContent = consent.checked ? "" : "Centang persetujuan sebelum mengirim.";
  if (!consent.checked) isValid = false;

  if (!isValid) {
    showToast("Periksa kembali data yang masih salah.");
    const firstInvalid = document.querySelector(".invalid");
    if (firstInvalid) firstInvalid.focus();
    return;
  }

  const registration = {
    nama: document.getElementById("nama").value.trim(),
    nim: document.getElementById("nim").value.trim(),
    email: document.getElementById("email").value.trim(),
    prodi: document.getElementById("prodi").value,
    alasan: document.getElementById("alasan").value.trim(),
    tanggal: new Date().toISOString()
  };

  // Demo penyimpanan lokal. Data hanya tersimpan pada browser/perangkat ini.
  const saved = JSON.parse(localStorage.getItem("himaRegistrations") || "[]");
  saved.push(registration);
  localStorage.setItem("himaRegistrations", JSON.stringify(saved));

  form.hidden = true;
  successMessage.hidden = false;
  showToast("Pendaftaran berhasil disimpan pada browser ini!");
});

document.getElementById("newRegistration").addEventListener("click", () => {
  form.reset();
  fields.forEach(field => setError(field, ""));
  document.getElementById("consentError").textContent = "";
  successMessage.hidden = true;
  form.hidden = false;
  showToast("Silakan isi formulir pendaftaran baru.");
});

// Efek fokus visual dan penanda menu sesuai bagian yang sedang dibuka.
const sections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll(".nav-link");
window.addEventListener("scroll", () => {
  let current = "beranda";
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 130) current = section.id;
  });
  navItems.forEach(item => {
    item.classList.toggle("active", item.getAttribute("href") === `#${current}`);
  });
});
