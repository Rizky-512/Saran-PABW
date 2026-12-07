export const DATASETS = {
  hr: {
    id: 'hr',
    name: 'Database HR (Slide P21)',
    shortName: 'HR',
    badge: 'Utama Ujian P21',
    description:
      '7 tabel relasional karyawan, departemen, lokasi, jabatan, dan riwayat kerja. Memuat semua data kunci dari slide P21 termasuk kasus NULL (King, Grant, Treasury).',
    tables: [
      {
        name: 'regions',
        columns: [
          { name: 'region_id', key: 'PK', type: 'INT' },
          { name: 'region_name', type: 'VARCHAR(25)' },
        ],
      },
      {
        name: 'countries',
        columns: [
          { name: 'country_id', key: 'PK', type: 'CHAR(2)' },
          { name: 'country_name', type: 'VARCHAR(40)' },
          { name: 'region_id', key: 'FK', ref: 'regions.region_id', type: 'INT' },
        ],
      },
      {
        name: 'locations',
        columns: [
          { name: 'location_id', key: 'PK', type: 'INT' },
          { name: 'city', type: 'VARCHAR(30)' },
          { name: 'country_id', key: 'FK', ref: 'countries.country_id', type: 'CHAR(2)' },
        ],
      },
      {
        name: 'departments',
        columns: [
          { name: 'department_id', key: 'PK', type: 'INT' },
          { name: 'department_name', type: 'VARCHAR(30)' },
          { name: 'manager_id', key: 'FK', ref: 'employees.employee_id', type: 'INT NULL' },
          { name: 'location_id', key: 'FK', ref: 'locations.location_id', type: 'INT' },
        ],
      },
      {
        name: 'jobs',
        columns: [
          { name: 'job_id', key: 'PK', type: 'VARCHAR(10)' },
          { name: 'job_title', type: 'VARCHAR(35)' },
          { name: 'min_salary', type: 'INT' },
          { name: 'max_salary', type: 'INT' },
        ],
      },
      {
        name: 'employees',
        columns: [
          { name: 'employee_id', key: 'PK', type: 'INT' },
          { name: 'first_name', type: 'VARCHAR(20)' },
          { name: 'last_name', type: 'VARCHAR(25)' },
          { name: 'email', key: 'UK', type: 'VARCHAR(25)' },
          { name: 'hire_date', type: 'DATE' },
          { name: 'job_id', key: 'FK', ref: 'jobs.job_id', type: 'VARCHAR(10)' },
          { name: 'salary', type: 'DECIMAL(8,2)' },
          { name: 'commission_pct', type: 'DECIMAL(2,2) NULL' },
          { name: 'manager_id', key: 'FK', ref: 'employees.employee_id', type: 'INT NULL' },
          { name: 'department_id', key: 'FK', ref: 'departments.department_id', type: 'INT NULL' },
        ],
      },
      {
        name: 'job_history',
        columns: [
          { name: 'employee_id', key: 'PK/FK', ref: 'employees.employee_id', type: 'INT' },
          { name: 'start_date', key: 'PK', type: 'DATE' },
          { name: 'end_date', type: 'DATE' },
          { name: 'job_id', key: 'FK', ref: 'jobs.job_id', type: 'VARCHAR(10)' },
          { name: 'department_id', key: 'FK', ref: 'departments.department_id', type: 'INT' },
        ],
      },
    ],
    sql: `
CREATE TABLE regions (
  region_id INTEGER PRIMARY KEY,
  region_name TEXT NOT NULL
);

CREATE TABLE countries (
  country_id TEXT PRIMARY KEY,
  country_name TEXT NOT NULL,
  region_id INTEGER NOT NULL REFERENCES regions(region_id)
);

CREATE TABLE locations (
  location_id INTEGER PRIMARY KEY,
  city TEXT NOT NULL,
  country_id TEXT NOT NULL REFERENCES countries(country_id)
);

CREATE TABLE departments (
  department_id INTEGER PRIMARY KEY,
  department_name TEXT NOT NULL,
  manager_id INTEGER NULL,
  location_id INTEGER NOT NULL REFERENCES locations(location_id)
);

CREATE TABLE jobs (
  job_id TEXT PRIMARY KEY,
  job_title TEXT NOT NULL,
  min_salary INTEGER NOT NULL,
  max_salary INTEGER NOT NULL
);

CREATE TABLE employees (
  employee_id INTEGER PRIMARY KEY,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  hire_date TEXT NOT NULL,
  job_id TEXT NOT NULL REFERENCES jobs(job_id),
  salary REAL NOT NULL,
  commission_pct REAL NULL,
  manager_id INTEGER NULL REFERENCES employees(employee_id),
  department_id INTEGER NULL REFERENCES departments(department_id)
);

CREATE TABLE job_history (
  employee_id INTEGER NOT NULL REFERENCES employees(employee_id),
  start_date TEXT NOT NULL,
  end_date TEXT NOT NULL,
  job_id TEXT NOT NULL REFERENCES jobs(job_id),
  department_id INTEGER NOT NULL REFERENCES departments(department_id),
  PRIMARY KEY (employee_id, start_date)
);

INSERT INTO regions VALUES
  (1, 'Europe'),
  (2, 'Americas'),
  (3, 'Asia'),
  (4, 'Middle East and Africa');

INSERT INTO countries VALUES
  ('US', 'United States of America', 2),
  ('CA', 'Canada', 2),
  ('UK', 'United Kingdom', 1),
  ('DE', 'Germany', 1),
  ('JP', 'Japan', 3),
  ('SG', 'Singapore', 3);

INSERT INTO locations VALUES
  (1400, 'Southlake', 'US'),
  (1500, 'South San Francisco', 'US'),
  (1700, 'Seattle', 'US'),
  (1800, 'Toronto', 'CA'),
  (2400, 'London', 'UK'),
  (2500, 'Oxford', 'UK'),
  (2700, 'Munich', 'DE');

INSERT INTO jobs VALUES
  ('AD_PRES', 'President', 20000, 40000),
  ('AD_VP', 'Administration Vice President', 15000, 30000),
  ('AD_ASST', 'Administration Assistant', 3000, 6000),
  ('FI_MGR', 'Finance Manager', 8200, 16000),
  ('FI_ACCOUNT', 'Accountant', 4200, 9000),
  ('AC_MGR', 'Accounting Manager', 8200, 16000),
  ('AC_ACCOUNT', 'Public Accountant', 4200, 9000),
  ('SA_MAN', 'Sales Manager', 10000, 20000),
  ('SA_REP', 'Sales Representative', 6000, 12000),
  ('PU_MAN', 'Purchasing Manager', 8000, 15000),
  ('PU_CLERK', 'Purchasing Clerk', 2500, 5500),
  ('ST_MAN', 'Stock Manager', 5500, 8500),
  ('ST_CLERK', 'Stock Clerk', 2000, 5000),
  ('IT_PROG', 'Programmer', 4000, 10000),
  ('MK_MAN', 'Marketing Manager', 9000, 15000),
  ('MK_REP', 'Marketing Representative', 4000, 9000),
  ('HR_REP', 'Human Resources Representative', 4000, 9000),
  ('PR_REP', 'Public Relations Representative', 4500, 10500);

INSERT INTO departments VALUES
  (10, 'Administration', 200, 1700),
  (20, 'Marketing', 201, 1800),
  (30, 'Purchasing', 114, 1700),
  (40, 'Human Resources', 203, 2400),
  (50, 'Shipping', 121, 1500),
  (60, 'IT', 103, 1400),
  (70, 'Public Relations', 204, 2700),
  (80, 'Sales', 145, 2500),
  (90, 'Executive', 100, 1700),
  (100, 'Finance', 108, 1700),
  (110, 'Accounting', 205, 1700),
  (120, 'Treasury', NULL, 1700);

INSERT INTO employees VALUES
  (100, 'Steven', 'King', 'SKING', '1987-06-17', 'AD_PRES', 24000, NULL, NULL, 90),
  (101, 'Neena', 'Kochhar', 'NKOCHHAR', '1989-09-21', 'AD_VP', 17000, NULL, 100, 90),
  (102, 'Lex', 'De Haan', 'LDEHAAN', '1993-01-13', 'AD_VP', 17000, NULL, 100, 90),
  (103, 'Alexander', 'Hunold', 'AHUNOLD', '1990-01-03', 'IT_PROG', 9000, NULL, 102, 60),
  (104, 'Bruce', 'Ernst', 'BERNST', '1991-05-21', 'IT_PROG', 6000, NULL, 103, 60),
  (105, 'David', 'Austin', 'DAUSTIN', '1997-06-25', 'IT_PROG', 4800, NULL, 103, 60),
  (106, 'Valli', 'Pataballa', 'VPATABAL', '1998-02-05', 'IT_PROG', 4800, NULL, 103, 60),
  (107, 'Diana', 'Lorentz', 'DLORENTZ', '1999-02-07', 'IT_PROG', 4200, NULL, 103, 60),
  (108, 'Nancy', 'Greenberg', 'NGREENBE', '1994-08-17', 'FI_MGR', 12000, NULL, 101, 100),
  (109, 'Daniel', 'Faviet', 'DFAVIET', '1994-08-16', 'FI_ACCOUNT', 9000, NULL, 108, 100),
  (110, 'John', 'Chen', 'JCHEN', '1997-09-28', 'FI_ACCOUNT', 8200, NULL, 108, 100),
  (113, 'Luis', 'Popp', 'LPOPP', '1999-12-07', 'FI_ACCOUNT', 6900, NULL, 108, 100),
  (114, 'Den', 'Raphaely', 'DRAPHEAL', '1994-12-07', 'PU_MAN', 11000, NULL, 100, 30),
  (115, 'Alexander', 'Khoo', 'AKHOO', '1995-05-18', 'PU_CLERK', 3100, NULL, 114, 30),
  (116, 'Shelli', 'Baida', 'SBAIDA', '1997-12-24', 'PU_CLERK', 2900, NULL, 114, 30),
  (118, 'Guy', 'Himuro', 'GHIMURO', '1998-11-15', 'PU_CLERK', 2600, NULL, 114, 30),
  (119, 'Karen', 'Colmenares', 'KCOLMENA', '1999-08-10', 'PU_CLERK', 2500, NULL, 114, 30),
  (120, 'Matthew', 'Weiss', 'MWEISS', '1996-07-18', 'ST_MAN', 8000, NULL, 100, 50),
  (121, 'Adam', 'Fripp', 'AFRIPP', '1997-04-10', 'ST_MAN', 8200, NULL, 100, 50),
  (122, 'Payam', 'Kaufling', 'PKAUFLIN', '1995-05-01', 'ST_MAN', 7900, NULL, 100, 50),
  (124, 'Kevin', 'Mourgos', 'KMOURGOS', '1999-11-16', 'ST_MAN', 5800, NULL, 100, 50),
  (125, 'Julia', 'Nayer', 'JNAYER', '1997-07-16', 'ST_CLERK', 3200, NULL, 120, 50),
  (126, 'Irene', 'Mikkilineni', 'IMIKKILI', '1998-09-28', 'ST_CLERK', 2700, NULL, 120, 50),
  (127, 'James', 'Landry', 'JLANDRY', '1999-01-14', 'ST_CLERK', 2400, NULL, 120, 50),
  (128, 'Steven', 'Markle', 'SMARKLE', '2000-03-08', 'ST_CLERK', 2200, NULL, 120, 50),
  (129, 'Laura', 'Bissot', 'LBISSOT', '1997-08-20', 'ST_CLERK', 3300, NULL, 121, 50),
  (130, 'Mozhe', 'Atkinson', 'MATKINSO', '1997-10-30', 'ST_CLERK', 2800, NULL, 121, 50),
  (131, 'James', 'Marlow', 'JAMRLOW', '1997-02-16', 'ST_CLERK', 2500, NULL, 121, 50),
  (132, 'TJ', 'Olson', 'TJOLSON', '1999-04-10', 'ST_CLERK', 2100, NULL, 121, 50),
  (135, 'Ki', 'Gee', 'KGEE', '1999-12-12', 'ST_CLERK', 2400, NULL, 122, 50),
  (136, 'Hazel', 'Philtanker', 'HPHILTAN', '2000-02-06', 'ST_CLERK', 2200, NULL, 122, 50),
  (141, 'Trenna', 'Rajs', 'TRAJS', '1995-10-17', 'ST_CLERK', 3500, NULL, 124, 50),
  (143, 'Randall', 'Matos', 'RMATOS', '1998-03-15', 'ST_CLERK', 2600, NULL, 124, 50),
  (145, 'John', 'Russell', 'JRUSSEL', '1996-10-01', 'SA_MAN', 14000, 0.40, 100, 80),
  (148, 'Gerald', 'Cambrault', 'GCAMBRAU', '1999-10-15', 'SA_MAN', 11000, 0.30, 100, 80),
  (149, 'Eleni', 'Zlotkey', 'EZLOTKEY', '2000-01-29', 'SA_MAN', 10500, 0.20, 100, 80),
  (159, 'Lindsey', 'Smith', 'LSMITH', '1997-03-10', 'SA_REP', 8000, 0.30, 145, 80),
  (171, 'William', 'Smith', 'WSMITH', '1999-02-23', 'SA_REP', 7400, 0.15, 148, 80),
  (173, 'Sundita', 'Kumar', 'SKUMAR', '2000-04-21', 'SA_REP', 6100, 0.10, 148, 80),
  (174, 'Ellen', 'Abel', 'EABEL', '1996-05-11', 'SA_REP', 11000, 0.30, 149, 80),
  (176, 'Sarath', 'Taylor', 'STAYLOR', '1998-03-24', 'SA_REP', 8600, 0.20, 149, 80),
  (178, 'Kimberely', 'Grant', 'KGRANT', '1999-05-24', 'SA_REP', 7000, 0.15, 149, NULL),
  (200, 'Jennifer', 'Whalen', 'JWHALEN', '1987-09-17', 'AD_ASST', 4400, NULL, 101, 10),
  (201, 'Michael', 'Hartstein', 'MHARTSTE', '1996-02-17', 'MK_MAN', 13000, NULL, 100, 20),
  (202, 'Pat', 'Fay', 'PFAY', '1997-08-17', 'MK_REP', 6000, NULL, 201, 20),
  (203, 'Susan', 'Mavris', 'SMAVRIS', '1994-06-07', 'HR_REP', 6500, NULL, 101, 40),
  (204, 'Hermann', 'Baer', 'HBAER', '1994-06-07', 'PR_REP', 10000, NULL, 101, 70),
  (205, 'Shelley', 'Higgins', 'SHIGGINS', '1994-06-07', 'AC_MGR', 12000, NULL, 101, 110),
  (206, 'William', 'Gietz', 'WGIETZ', '1994-06-07', 'AC_ACCOUNT', 8300, NULL, 205, 110);

INSERT INTO job_history VALUES
  (102, '1993-01-13', '1998-07-24', 'IT_PROG', 60),
  (101, '1989-09-21', '1993-10-27', 'AC_ACCOUNT', 110),
  (101, '1993-10-28', '1997-03-15', 'AC_MGR', 110),
  (201, '1996-02-17', '1999-12-19', 'MK_REP', 20),
  (114, '1998-03-24', '1999-12-31', 'ST_CLERK', 50),
  (200, '1987-09-17', '1993-06-17', 'AD_ASST', 90),
  (176, '1998-03-24', '1998-12-31', 'SA_REP', 80),
  (176, '1999-01-01', '1999-12-31', 'SA_MAN', 80);
`,
  },

  autorent: {
    id: 'autorent',
    name: 'AutoRent (Slide P19 & P20)',
    shortName: 'AutoRent',
    badge: 'Studi Kasus ERD',
    description:
      'Skema 3NF rental mobil AutoRent dari P19 & P20 dengan contoh denormalisasi yang disengaja (total_biaya) dan pelanggan/mobil yang belum pernah bertransaksi.',
    tables: [
      {
        name: 'jenis_mobil',
        columns: [
          { name: 'jenis_id', key: 'PK', type: 'INT' },
          { name: 'nama_jenis', type: 'VARCHAR(30)' },
        ],
      },
      {
        name: 'mobil',
        columns: [
          { name: 'mobil_id', key: 'PK', type: 'INT' },
          { name: 'nomor_polisi', key: 'UK', type: 'VARCHAR(12)' },
          { name: 'merek', type: 'VARCHAR(30)' },
          { name: 'model', type: 'VARCHAR(30)' },
          { name: 'tahun', type: 'INT' },
          { name: 'warna', type: 'VARCHAR(20)' },
          { name: 'tarif_harian', type: 'DECIMAL(10,2)' },
          { name: 'jenis_id', key: 'FK', ref: 'jenis_mobil.jenis_id', type: 'INT' },
        ],
      },
      {
        name: 'pelanggan',
        columns: [
          { name: 'pelanggan_id', key: 'PK', type: 'INT' },
          { name: 'nama_lengkap', type: 'VARCHAR(80)' },
          { name: 'telepon', type: 'VARCHAR(20)' },
          { name: 'alamat', type: 'VARCHAR(120)' },
        ],
      },
      {
        name: 'transaksi_sewa',
        columns: [
          { name: 'transaksi_id', key: 'PK', type: 'INT' },
          { name: 'pelanggan_id', key: 'FK', ref: 'pelanggan.pelanggan_id', type: 'INT' },
          { name: 'mobil_id', key: 'FK', ref: 'mobil.mobil_id', type: 'INT' },
          { name: 'tanggal_mulai', type: 'DATE' },
          { name: 'tanggal_selesai', type: 'DATE NULL' },
          { name: 'total_biaya', type: 'DECIMAL(12,2) NULL' },
        ],
      },
    ],
    sql: `
CREATE TABLE jenis_mobil (
  jenis_id INTEGER PRIMARY KEY,
  nama_jenis TEXT NOT NULL UNIQUE
);

CREATE TABLE mobil (
  mobil_id INTEGER PRIMARY KEY,
  nomor_polisi TEXT NOT NULL UNIQUE,
  merek TEXT NOT NULL,
  model TEXT NOT NULL,
  tahun INTEGER NOT NULL,
  warna TEXT NOT NULL,
  tarif_harian REAL NOT NULL,
  jenis_id INTEGER NOT NULL REFERENCES jenis_mobil(jenis_id)
);

CREATE TABLE pelanggan (
  pelanggan_id INTEGER PRIMARY KEY,
  nama_lengkap TEXT NOT NULL,
  telepon TEXT NOT NULL,
  alamat TEXT NOT NULL
);

CREATE TABLE transaksi_sewa (
  transaksi_id INTEGER PRIMARY KEY,
  pelanggan_id INTEGER NOT NULL REFERENCES pelanggan(pelanggan_id),
  mobil_id INTEGER NOT NULL REFERENCES mobil(mobil_id),
  tanggal_mulai TEXT NOT NULL,
  tanggal_selesai TEXT NULL,
  total_biaya REAL NULL
);

INSERT INTO jenis_mobil VALUES
  (1, 'SUV'),
  (2, 'MPV'),
  (3, 'Sedan'),
  (4, 'City Car');

INSERT INTO mobil VALUES
  (1, 'AB 1234 CD', 'Toyota', 'Fortuner', 2023, 'Hitam', 750000, 1),
  (2, 'AB 5678 EF', 'Honda', 'CR-V', 2022, 'Putih', 650000, 1),
  (3, 'AB 2024 XY', 'Toyota', 'Avanza', 2023, 'Silver', 350000, 2),
  (4, 'B 8899 KL', 'Toyota', 'Camry', 2021, 'Hitam', 850000, 3),
  (5, 'AB 9012 GH', 'Daihatsu', 'Xenia', 2022, 'Merah', 320000, 2),
  (6, 'AB 7777 ZZ', 'Honda', 'Brio', 2024, 'Kuning', 280000, 4);

INSERT INTO pelanggan VALUES
  (1, 'Budi Santoso', '0812-333-111', 'Sleman, DIY'),
  (2, 'Ayu Lestari', '0856-444-222', 'Yogyakarta, DIY'),
  (3, 'Citra Dewi', '0813-555-333', 'Bantul, DIY'),
  (4, 'Dimas Pratama', '0878-666-444', 'Kulon Progo, DIY'),
  (5, 'Eka Wulandari', '0819-777-555', 'Sleman, DIY');

INSERT INTO transaksi_sewa VALUES
  (101, 1, 3, '2026-10-01', '2026-10-03', 700000),
  (102, 1, 5, '2026-10-10', '2026-10-12', 640000),
  (103, 2, 1, '2026-10-05', '2026-10-08', 2250000),
  (104, 2, 3, '2026-10-15', '2026-10-17', 700000),
  (105, 4, 2, '2026-10-18', '2026-10-20', 1300000),
  (106, 1, 1, '2026-11-01', NULL, NULL);
`,
  },

  akademik: {
    id: 'akademik',
    name: 'Sistem Akademik UII (Slide P20)',
    shortName: 'Akademik',
    badge: 'Hasil 3NF P20',
    description:
      'Skema hasil normalisasi 3NF dari slide P20: fakultas, jurusan, mahasiswa, mata_kuliah, pengambilan (tabel jembatan M:N dengan PK gabungan), dan keahlian.',
    tables: [
      {
        name: 'fakultas',
        columns: [
          { name: 'fakultas_id', key: 'PK', type: 'INT' },
          { name: 'nama', type: 'VARCHAR(100)' },
          { name: 'singkatan', key: 'UK', type: 'VARCHAR(10)' },
        ],
      },
      {
        name: 'jurusan',
        columns: [
          { name: 'jurusan_id', key: 'PK', type: 'INT' },
          { name: 'nama', type: 'VARCHAR(100)' },
          { name: 'fakultas_id', key: 'FK', ref: 'fakultas.fakultas_id', type: 'INT' },
        ],
      },
      {
        name: 'mahasiswa',
        columns: [
          { name: 'nim', key: 'PK', type: 'VARCHAR(10)' },
          { name: 'nama', type: 'VARCHAR(100)' },
          { name: 'ipk', type: 'DECIMAL(3,2) NULL' },
          { name: 'status', type: 'TEXT' },
          { name: 'jurusan_id', key: 'FK', ref: 'jurusan.jurusan_id', type: 'INT' },
        ],
      },
      {
        name: 'mata_kuliah',
        columns: [
          { name: 'kode_mk', key: 'PK', type: 'VARCHAR(8)' },
          { name: 'nama_mk', type: 'VARCHAR(100)' },
          { name: 'sks', type: 'INT' },
          { name: 'dosen', type: 'VARCHAR(100)' },
        ],
      },
      {
        name: 'pengambilan',
        columns: [
          { name: 'nim', key: 'PK/FK', ref: 'mahasiswa.nim', type: 'VARCHAR(10)' },
          { name: 'kode_mk', key: 'PK/FK', ref: 'mata_kuliah.kode_mk', type: 'VARCHAR(8)' },
          { name: 'semester', type: 'INT' },
          { name: 'nilai', type: 'DECIMAL(5,2) NULL' },
        ],
      },
    ],
    sql: `
CREATE TABLE fakultas (
  fakultas_id INTEGER PRIMARY KEY,
  nama TEXT NOT NULL,
  singkatan TEXT NOT NULL UNIQUE
);

CREATE TABLE jurusan (
  jurusan_id INTEGER PRIMARY KEY,
  nama TEXT NOT NULL,
  fakultas_id INTEGER NOT NULL REFERENCES fakultas(fakultas_id)
);

CREATE TABLE mahasiswa (
  nim TEXT PRIMARY KEY,
  nama TEXT NOT NULL,
  ipk REAL NULL,
  status TEXT NOT NULL DEFAULT 'aktif',
  jurusan_id INTEGER NOT NULL REFERENCES jurusan(jurusan_id)
);

CREATE TABLE mata_kuliah (
  kode_mk TEXT PRIMARY KEY,
  nama_mk TEXT NOT NULL,
  sks INTEGER NOT NULL,
  dosen TEXT NOT NULL
);

CREATE TABLE pengambilan (
  nim TEXT NOT NULL REFERENCES mahasiswa(nim),
  kode_mk TEXT NOT NULL REFERENCES mata_kuliah(kode_mk),
  semester INTEGER NOT NULL,
  nilai REAL NULL,
  PRIMARY KEY (nim, kode_mk)
);

INSERT INTO fakultas VALUES
  (1, 'Teknologi Industri', 'FTI'),
  (2, 'Bisnis dan Ekonomika', 'FBE'),
  (3, 'Teknik Sipil dan Perencanaan', 'FTSP');

INSERT INTO jurusan VALUES
  (10, 'Informatika', 1),
  (11, 'Teknik Industri', 1),
  (20, 'Manajemen', 2),
  (30, 'Arsitektur', 3);

INSERT INTO mahasiswa VALUES
  ('10011100', 'Satria', 3.72, 'aktif', 10),
  ('10011101', 'Bayangan', 3.55, 'aktif', 10),
  ('10011102', 'Rahadian', 3.88, 'aktif', 10),
  ('10011103', 'Nadia', 3.40, 'cuti', 11),
  ('10011104', 'Farhan', NULL, 'aktif', 20);

INSERT INTO mata_kuliah VALUES
  ('A101', 'Basis Data', 3, 'Dr. Hendrik'),
  ('A102', 'Algoritma', 3, 'Dr. Feri'),
  ('A103', 'PABW', 4, 'Hari Setiaji'),
  ('A104', 'Jaringan Komputer', 3, 'Dr. Feri');

INSERT INTO pengambilan VALUES
  ('10011100', 'A101', 3, 85),
  ('10011100', 'A102', 3, 78),
  ('10011100', 'A103', 3, 92),
  ('10011101', 'A101', 3, 90),
  ('10011101', 'A102', 3, 72),
  ('10011102', 'A101', 3, 88),
  ('10011102', 'A103', 3, NULL);
`,
  },

  pustaka: {
    id: 'pustaka',
    name: 'PustakaUII (Variasi Ujian)',
    shortName: 'PustakaUII',
    badge: 'Studi Kasus Baru',
    description:
      'Perpustakaan kampus dengan relasi M:N antara peminjaman dan buku (melalui detail_peminjaman) serta denda keterlambatan.',
    tables: [
      {
        name: 'kategori',
        columns: [
          { name: 'kategori_id', key: 'PK', type: 'INT' },
          { name: 'nama_kategori', type: 'VARCHAR(50)' },
        ],
      },
      {
        name: 'buku',
        columns: [
          { name: 'buku_id', key: 'PK', type: 'INT' },
          { name: 'isbn', key: 'UK', type: 'VARCHAR(20)' },
          { name: 'judul', type: 'VARCHAR(120)' },
          { name: 'stok', type: 'INT' },
          { name: 'kategori_id', key: 'FK', ref: 'kategori.kategori_id', type: 'INT' },
        ],
      },
      {
        name: 'anggota',
        columns: [
          { name: 'anggota_id', key: 'PK', type: 'INT' },
          { name: 'nama', type: 'VARCHAR(80)' },
          { name: 'prodi', type: 'VARCHAR(50)' },
        ],
      },
      {
        name: 'peminjaman',
        columns: [
          { name: 'pinjam_id', key: 'PK', type: 'INT' },
          { name: 'anggota_id', key: 'FK', ref: 'anggota.anggota_id', type: 'INT' },
          { name: 'tgl_pinjam', type: 'DATE' },
          { name: 'tgl_kembali', type: 'DATE NULL' },
        ],
      },
      {
        name: 'detail_peminjaman',
        columns: [
          { name: 'pinjam_id', key: 'PK/FK', ref: 'peminjaman.pinjam_id', type: 'INT' },
          { name: 'buku_id', key: 'PK/FK', ref: 'buku.buku_id', type: 'INT' },
          { name: 'denda', type: 'INT' },
        ],
      },
    ],
    sql: `
CREATE TABLE kategori (
  kategori_id INTEGER PRIMARY KEY,
  nama_kategori TEXT NOT NULL UNIQUE
);

CREATE TABLE buku (
  buku_id INTEGER PRIMARY KEY,
  isbn TEXT NOT NULL UNIQUE,
  judul TEXT NOT NULL,
  stok INTEGER NOT NULL,
  kategori_id INTEGER NOT NULL REFERENCES kategori(kategori_id)
);

CREATE TABLE anggota (
  anggota_id INTEGER PRIMARY KEY,
  nama TEXT NOT NULL,
  prodi TEXT NOT NULL
);

CREATE TABLE peminjaman (
  pinjam_id INTEGER PRIMARY KEY,
  anggota_id INTEGER NOT NULL REFERENCES anggota(anggota_id),
  tgl_pinjam TEXT NOT NULL,
  tgl_kembali TEXT NULL
);

CREATE TABLE detail_peminjaman (
  pinjam_id INTEGER NOT NULL REFERENCES peminjaman(pinjam_id),
  buku_id INTEGER NOT NULL REFERENCES buku(buku_id),
  denda INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (pinjam_id, buku_id)
);

INSERT INTO kategori VALUES
  (1, 'Basis Data'),
  (2, 'Pemrograman Web'),
  (3, 'Jaringan'),
  (4, 'Kecerdasan Buatan');

INSERT INTO buku VALUES
  (1, '978-0132943260', 'Database Systems (Connolly & Begg)', 4, 1),
  (2, '978-0321884497', 'Database Design for Mere Mortals', 2, 1),
  (3, '978-1492056355', 'Learning PHP, MySQL & JavaScript', 5, 2),
  (4, '978-0133594140', 'Computer Networking', 3, 3),
  (5, '978-0134610993', 'Artificial Intelligence Modern Approach', 1, 4);

INSERT INTO anggota VALUES
  (1, 'Rafi Ahmad', 'Informatika'),
  (2, 'Siti Nurhaliza', 'Informatika'),
  (3, 'Bagas Prakoso', 'Teknik Industri'),
  (4, 'Lina Marlina', 'Arsitektur');

INSERT INTO peminjaman VALUES
  (501, 1, '2026-10-01', '2026-10-08'),
  (502, 1, '2026-10-15', NULL),
  (503, 2, '2026-10-04', '2026-10-14'),
  (504, 3, '2026-10-20', NULL);

INSERT INTO detail_peminjaman VALUES
  (501, 1, 0),
  (501, 3, 0),
  (502, 2, 0),
  (503, 1, 5000),
  (503, 4, 5000),
  (504, 3, 0);
`,
  },

  klinik: {
    id: 'klinik',
    name: 'Klinik Sehat (Variasi Ujian)',
    shortName: 'Klinik',
    badge: 'Studi Kasus Baru',
    description:
      'Sistem rekam medis klinik dengan relasi 1:N (poli → dokter, pasien → kunjungan) dan M:N (kunjungan ↔ obat melalui resep).',
    tables: [
      {
        name: 'poli',
        columns: [
          { name: 'poli_id', key: 'PK', type: 'INT' },
          { name: 'nama_poli', type: 'VARCHAR(50)' },
        ],
      },
      {
        name: 'dokter',
        columns: [
          { name: 'dokter_id', key: 'PK', type: 'INT' },
          { name: 'nama_dokter', type: 'VARCHAR(80)' },
          { name: 'tarif_konsultasi', type: 'INT' },
          { name: 'poli_id', key: 'FK', ref: 'poli.poli_id', type: 'INT' },
        ],
      },
      {
        name: 'pasien',
        columns: [
          { name: 'pasien_id', key: 'PK', type: 'INT' },
          { name: 'nama_pasien', type: 'VARCHAR(80)' },
          { name: 'kota', type: 'VARCHAR(40)' },
        ],
      },
      {
        name: 'kunjungan',
        columns: [
          { name: 'kunjungan_id', key: 'PK', type: 'INT' },
          { name: 'pasien_id', key: 'FK', ref: 'pasien.pasien_id', type: 'INT' },
          { name: 'dokter_id', key: 'FK', ref: 'dokter.dokter_id', type: 'INT' },
          { name: 'tanggal', type: 'DATE' },
          { name: 'biaya_total', type: 'INT' },
        ],
      },
    ],
    sql: `
CREATE TABLE poli (
  poli_id INTEGER PRIMARY KEY,
  nama_poli TEXT NOT NULL
);

CREATE TABLE dokter (
  dokter_id INTEGER PRIMARY KEY,
  nama_dokter TEXT NOT NULL,
  tarif_konsultasi INTEGER NOT NULL,
  poli_id INTEGER NOT NULL REFERENCES poli(poli_id)
);

CREATE TABLE pasien (
  pasien_id INTEGER PRIMARY KEY,
  nama_pasien TEXT NOT NULL,
  kota TEXT NOT NULL
);

CREATE TABLE kunjungan (
  kunjungan_id INTEGER PRIMARY KEY,
  pasien_id INTEGER NOT NULL REFERENCES pasien(pasien_id),
  dokter_id INTEGER NOT NULL REFERENCES dokter(dokter_id),
  tanggal TEXT NOT NULL,
  biaya_total INTEGER NOT NULL
);

INSERT INTO poli VALUES
  (1, 'Umum'),
  (2, 'Gigi'),
  (3, 'Anak'),
  (4, 'Mata');

INSERT INTO dokter VALUES
  (10, 'dr. Arif', 75000, 1),
  (11, 'dr. Bela', 80000, 1),
  (12, 'drg. Candra', 120000, 2),
  (13, 'dr. Dina, Sp.A', 150000, 3);

INSERT INTO pasien VALUES
  (1, 'Hendra', 'Sleman'),
  (2, 'Indah', 'Yogyakarta'),
  (3, 'Joko', 'Bantul'),
  (4, 'Kartika', 'Sleman');

INSERT INTO kunjungan VALUES
  (1001, 1, 10, '2026-10-02', 110000),
  (1002, 2, 12, '2026-10-03', 185000),
  (1003, 1, 12, '2026-10-09', 150000),
  (1004, 3, 13, '2026-10-12', 210000),
  (1005, 2, 10, '2026-10-15', 95000);
`,
  },
};
