function hitungHarga() {
    const hargaPokok = parseFloat(document.getElementById("hargaPokok").value);

    if (isNaN(hargaPokok) || hargaPokok <= 0) {
        alert("Masukkan harga pokok yang valid!");
        return;
    }

    const biayaPromo = hargaPokok * 0.045;
    const biayaKategori = hargaPokok * 0.095;
    const biayaPenanganan = 1250;

    const hargaJual = hargaPokok + biayaPromo + biayaKategori + biayaPenanganan;

    document.getElementById("hasil").innerText = 
        "Rp " + hargaJual.toLocaleString("id-ID");
}
