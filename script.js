
const form = document.getElementById("registrationForm");
const successMessage = document.getElementById("successMessage");
const toast = document.getElementById("toast");

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

// MENU RESPONSIF
menuToggle.addEventListener("click", function () {
    navMenu.classList.toggle("open");
});

document.querySelectorAll("#navMenu a").forEach(function (link) {
    link.addEventListener("click", function () {
        navMenu.classList.remove("open");
    });
});

// NOTIFIKASI
function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(function () {
        toast.classList.remove("show");
    }, 3000);
}

// VALIDASI FORMULIR
const fields = ["nama", "nim", "email", "prodi", "alasan"];

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function setError(field, message) {
    const input = document.getElementById(field);
    const error = document.getElementById(field + "Error");

    input.classList.toggle("invalid", Boolean(message));
    error.textContent = message;
}

// EVENT INPUT
fields.forEach(function (field) {
    const input = document.getElementById(field);

    input.addEventListener("focus", function () {
        input.classList.remove("invalid");
    });

    input.addEventListener("blur", function () {
        validateField(field);
    });

    input.addEventListener("input", function () {
        if (input.value.trim() !== "") {
            validateField(field);
        }
    });
});

function validateField(field) {
    const input = document.getElementById(field);
    const value = input.value.trim();

    let message = "";

    if (value === "") {
        message = "Bagian ini wajib diisi.";
    } else if (field === "email" && !emailPattern.test(value)) {
        message = "Masukkan alamat email yang valid.";
    } else if (field === "nim" && !/^[0-9]+$/.test(value)) {
        message = "NIM harus berupa angka.";
    }

    setError(field, message);

    return message === "";
}

// PROSES SUBMIT
form.addEventListener("submit", function (event) {
    event.preventDefault();

    let valid = true;

    fields.forEach(function (field) {
        if (!validateField(field)) {
            valid = false;
        }
    });

    const persetujuan = document.getElementById("persetujuan");
    const persetujuanError = document.getElementById("persetujuanError");

    if (!persetujuan.checked) {
        persetujuanError.textContent =
            "Silakan centang persetujuan terlebih dahulu.";
        valid = false;
    } else {
        persetujuanError.textContent = "";
    }

    if (!valid) {
        showToast("Periksa kembali data pendaftaran kamu.");

        const firstInvalid = document.querySelector(".invalid");

        if (firstInvalid) {
            firstInvalid.focus();
        }

        return;
    }

    // MENGAMBIL DATA
    const dataPendaftar = {
        nama: document.getElementById("nama").value.trim(),
        nim: document.getElementById("nim").value.trim(),
        email: document.getElementById("email").value.trim(),
        prodi: document.getElementById("prodi").value,
        alasan: document.getElementById("alasan").value.trim(),
        tanggal: new Date().toLocaleString("id-ID")
    };

    // MENYIMPAN DATA DI BROWSER
    try {
        const dataLama = JSON.parse(
            localStorage.getItem("pendaftaranHIMA") || "[]"
        );

        dataLama.push(dataPendaftar);

        localStorage.setItem(
            "pendaftaranHIMA",
            JSON.stringify(dataLama)
        );
    } catch (error) {
        showToast("Penyimpanan browser tidak tersedia.");
        return;
    }

    // MENAMPILKAN NOTIFIKASI BERHASIL
    form.hidden = true;
    successMessage.hidden = false;

    showToast("Pendaftaran berhasil!");
});

// PENDAFTARAN BARU
document.getElementById("newRegistration")
    .addEventListener("click", function () {

        form.reset();

        fields.forEach(function (field) {
            setError(field, "");
        });

        document.getElementById("persetujuanError").textContent = "";

        successMessage.hidden = true;
        form.hidden = false;

        showToast("Silakan isi formulir kembali.");
    });

// PESAN SAAT PERSETUJUAN DIUBAH
document.getElementById("persetujuan")
    .addEventListener("change", function () {
        if (this.checked) {
            document.getElementById("persetujuanError").textContent = "";
        }
    });
