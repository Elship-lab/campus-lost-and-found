
CREATE DATABASE db_lofound;
GO

USE db_lofound;
GO

-- A. Membuat Tabel Pengguna
CREATE TABLE pengguna (
    email VARCHAR(100) NOT NULL,
    password VARCHAR(255) NOT NULL,
    nama_lengkap VARCHAR(100) NOT NULL,
    peran VARCHAR(20) NOT NULL DEFAULT 'student',
    CONSTRAINT PK_pengguna PRIMARY KEY (email)
);
GO
-- B. Membuat Tabel Laporan Barang
CREATE TABLE laporan_barang (
    id_laporan VARCHAR(50) NOT NULL,
    judul_barang VARCHAR(150) NOT NULL,
    deskripsi NVARCHAR(MAX) NOT NULL, 
    tipe VARCHAR(10) NOT NULL, -- 
    kategori VARCHAR(30) NOT NULL,
    lokasi VARCHAR(100) NOT NULL,
    tanggal_kejadian DATE NOT NULL,
    kontak_pelapor VARCHAR(100) NOT NULL,
    email_pelapor VARCHAR(100) NOT NULL,
    status_barang VARCHAR(20) NOT NULL DEFAULT 'reported', 
    foto_barang VARCHAR(MAX) NULL, 
    CONSTRAINT PK_laporan_barang PRIMARY KEY (id_laporan),
    CONSTRAINT FK_laporan_pengguna FOREIGN KEY (email_pelapor) 
        REFERENCES pengguna(email) ON DELETE CASCADE
);
GO
-- C. Membuat Tabel Klaim Barang
CREATE TABLE klaim_barang (
    id_klaim VARCHAR(50) NOT NULL,
    id_laporan VARCHAR(50) NOT NULL,
    email_pengklaim VARCHAR(100) NOT NULL,
    tanggal_klaim DATETIME NOT NULL DEFAULT GETDATE(), 
    status_klaim VARCHAR(20) NOT NULL DEFAULT 'pending', 
    keterangan NVARCHAR(MAX) NULL,
    CONSTRAINT PK_klaim_barang PRIMARY KEY (id_klaim),
    CONSTRAINT FK_klaim_laporan FOREIGN KEY (id_laporan) 
        REFERENCES laporan_barang(id_laporan) ON DELETE CASCADE,
    CONSTRAINT FK_klaim_pengguna FOREIGN KEY (email_pengklaim) 
        REFERENCES pengguna(email) ON DELETE NO ACTION 
);
GO

-- 4. INSERT DATA DEMO AWAL 

-- Mengisi Data Pengguna Demo
INSERT INTO pengguna (email, password, nama_lengkap, peran) VALUES
('admin@retrievo.com', 'admin123', 'Staf Rektorat (Admin)', 'admin'),
('mahasiswa@univ.ac.id', 'student123', 'Budi Santoso', 'student'),
('siti@univ.ac.id', 'student123', 'Siti Aminah', 'student');
GO
-- Mengisi Data Laporan Barang Demo
INSERT INTO laporan_barang (id_laporan, judul_barang, deskripsi, tipe, kategori, lokasi, tanggal_kejadian, kontak_pelapor, email_pelapor, status_barang) VALUES
('item-1', 'iPhone 13 Pro Max Alpine Green', 'Ditemukan iPhone 13 Pro Max di meja pojok lantai 2 perpustakaan pusat.', 
'found', 'electronics', 'Perpustakaan', '2026-06-15', 'WhatsApp 0812-3456-7890', 'admin@retrievo.com', 'verified'),
('item-2', 'Kunci Motor Honda Hitam & Gantungan Stitch', 'Kehilangan kunci motor Honda dengan gantungan Stitch biru di parkiran.', 
'lost', 'keys', 'Area Parkir', '2026-06-17', '0856-7890-1234', 'mahasiswa@univ.ac.id', 'reported');
GO