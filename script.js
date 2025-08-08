function tampilkanData() {
  const input = document.getElementById("namaInput");
  const nama = input.value.trim();
  const keluar = document.getElementById("keluar");

  if (nama === "") {
    keluar.innerHTML = "Silakan Masukkan Nama Dahulu!";
    keluar.style.color = "brown";
  } else {
    const capitalized = nama.charAt(0).toUpperCase() + nama.slice(1);
    keluar.innerHTML = "Halo, " + capitalized + "! Selamat datang.";
    keluar.style.color = "gray";
  }
}

function resetData() {
  document.getElementById("namaInput").value = "";
  const keluar = document.getElementById("keluar");
  keluar.innerHTML = "";
  keluar.style.color = "";
}

function tambahTugas() {
  const input = document.getElementById("taskInput");
  const task = input.value.trim();
  const taskList = document.getElementById("taskList");

  if (task === "") {
    alert("Tugas tidak boleh kosong!");
    return;
  }

  const listItem = document.createElement("li");
  listItem.textContent = task;

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Hapus";
  deleteBtn.onclick = function () {
    const yakin = confirm("Yakin ingin menghapus tugas ini?");
    if (yakin) {
      taskList.removeChild(listItem);
    }
  };

  listItem.appendChild(deleteBtn);
  taskList.appendChild(listItem);
  input.value = "";
}

function hapusSemuaTugas() {
  const yakin = confirm("Yakin ingin menghapus semua tugas?");
  if (yakin) {
    document.getElementById("taskList").innerHTML = "";
  }
}
