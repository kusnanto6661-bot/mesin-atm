console.log("script.js berhasil dijalankan");

const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const kode = document.getElementById("kode").value;
    const pin = document.getElementById("pin").value;

    try {
      const res = await fetch("/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kode, pin }),
      });

      const data = await res.json();

      if (data.success) {
        alert("Login Berhasil!");
      } else {
        alert("Kode atau PIN salah!");
      }
    } catch (err) {
      console.error("Gagal terhubung ke server:", err);
      alert("Server tidak merespons!");
    }
  });
} else {
  console.error("Elemen loginForm tidak ditemukan!");
}
