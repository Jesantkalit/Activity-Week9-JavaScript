var umur = prompt("Masukkan umur Anda:");
var jenisKelamin = prompt("Masukkan jenis kelamin Anda (M/F):");

if (jenisKelamin == "M") {
    if (umur >= 17) {
        alert("Anda adalah pria dewasa.");
    } else {
        alert("Anda adalah remaja pria.");
    }
} else if (jenisKelamin == "F") {
    if (umur >= 17) {
        alert("Anda adalah wanita dewasa.");
    } else {
        alert("Anda adalah remaja wanita.");
    }
} else {
    alert("Jenis kelamin tidak dikenali.");
}
