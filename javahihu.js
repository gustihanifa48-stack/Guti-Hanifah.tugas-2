// ==========
// DATA KERANJANG
// ==========
let keranjang = [];

const daftarKeranjang = document.getElementById("daftar-keranjang");
const totalBelanja = document.getElementById("total-belanja");
const btnCheckout = document.getElementById("btn-checkout");
const formCheckout = document.getElementById("form-checkout");

// ==========
// FORMAT RUPIAH
// ==========
function formatRupiah(angka) {
    return "Rp" + angka.toLocaleString("id-ID");
}

// ==========
// TAMPILKAN KERANJANG
// ==========
function tampilkanKeranjang() {
    daftarKeranjang.innerHTML = "";

    if (keranjang.length === 0) {
        daftarKeranjang.innerHTML = "Belum ada produk.";
        totalBelanja.textContent = "Rp0";
        return;
    }

    let total = 0;

    keranjang.forEach((item, index) => {
        const subtotal = item.harga * item.jumlah;
        total += subtotal;

        const div = document.createElement("div");
        div.className = "item-keranjang";

        div.innerHTML = `
            <div>
                <strong>${item.nama}</strong><br>
                ${formatRupiah(item.harga)} × ${item.jumlah}
            </div>
            <div>
                <strong>${formatRupiah(subtotal)}</strong>
                <br>
                <button type="button" class="btn-kurang" data-index="${index}">-</button>
                <button type="button" class="btn-tambah-qty" data-index="${index}">+</button>
                <button type="button" class="btn-hapus" data-index="${index}">Hapus</button>
            </div>
        `;

        daftarKeranjang.appendChild(div);
    });

    totalBelanja.textContent = formatRupiah(total);
}

// ==========
// TAMBAH PRODUK
// ==========
document.querySelectorAll(".btn-tambah").forEach(button => {
    button.addEventListener("click", function () {
        const kartu = this.closest(".kartu-produk");

        const id = kartu.dataset.id;
        const nama = kartu.dataset.nama;
        const harga = parseInt(kartu.dataset.harga);

        const produkAda = keranjang.find(item => item.id === id);

        if (produkAda) {
            produkAda.jumlah++;
        } else {
            keranjang.push({
                id: id,
                nama: nama,
                harga: harga,
                jumlah: 1
            });
        }

        tampilkanKeranjang();
        alert(nama + " ditambahkan ke keranjang!");
    });
});

// ==========
// KURANG / HAPUS
// ==========
daftarKeranjang.addEventListener("click", function (e) {
    const index = e.target.dataset.index;

    if (e.target.classList.contains("btn-tambah-qty")) {
        keranjang[index].jumlah++;
        tampilkanKeranjang();
    }

    if (e.target.classList.contains("btn-kurang")) {
        keranjang[index].jumlah--;

        if (keranjang[index].jumlah <= 0) {
            keranjang.splice(index, 1);
        }

        tampilkanKeranjang();
    }

    if (e.target.classList.contains("btn-hapus")) {
        keranjang.splice(index, 1);
        tampilkanKeranjang();
    }
});

// ==========
// PINDAH KE CHECKOUT
// ==========
btnCheckout.addEventListener("click", function () {
    if (keranjang.length === 0) {
        alert("Keranjang masih kosong!");
        return;
    }

    document.getElementById("checkout").scrollIntoView({
        behavior: "smooth"
    });
});

// ==========
// VALIDASI + PESANAN
// ==========
formCheckout.addEventListener("submit", function (e) {
    e.preventDefault();

    const nama = document.getElementById("nama").value.trim();
    const telepon = document.getElementById("telepon").value.trim();
    const alamat = document.getElementById("alamat").value.trim();
    const pembayaran = document.getElementById("pembayaran").value;

    if (keranjang.length === 0) {
        alert("Keranjang masih kosong, tidak bisa pesan!");
        return;
    }

    if (nama === "" || telepon === "" || alamat === "" || pembayaran === "") {
        alert("Mohon isi semua data dulu ya!");
        return;
    }

    alert("Pesanan berhasil dibuat!\nTerima kasih " + nama + " 😊");

    keranjang = [];
    tampilkanKeranjang();
    formCheckout.reset();
});

// panggil awal
tampilkanKeranjang();