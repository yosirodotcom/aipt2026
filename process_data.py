import os
import pandas as pd
import json

data_dir = 'data'
output_dir = 'dashboard/public/data'
output_file = os.path.join(output_dir, 'survey_data.json')

if not os.path.exists(output_dir):
    os.makedirs(output_dir)

all_data = []

# Map kolom agar seragam (nama kolom bisa berbeda sedikit, kita asumsikan urutannya sama karena dari Google Form yang sama)
expected_columns = [
    "Timestamp", "Nama Instansi", "Bidang Usaha", "Jenis Kerjasama", "Lama Bekerja Sama",
    "Kesesuaian program dengan kebutuhan mitra", "Kejelasan ruang lingkup kerja sama",
    "Profesionalisme tim pelaksana", "Ketepatan waktu pelaksanaan", "Kemudahan berkomunikasi",
    "Respons terhadap permasalahan", "Manfaat program bagi institusi mitra",
    "Dampak terhadap peningkatan kapasitas SDM", "Komitmen keberlanjutan kerja sama",
    "Kepuasan secara keseluruhan", "Saran dan Masukan"
]

for filename in os.listdir(data_dir):
    if filename.endswith('.csv'):
        # Ekstrak tahun dari nama file
        year = "Unknown"
        if "2024" in filename:
            year = "2024"
        elif "2025" in filename:
            year = "2025"
        elif "2026" in filename:
            year = "2026"
            
        filepath = os.path.join(data_dir, filename)
        try:
            df = pd.read_csv(filepath)
            # Standarisasi nama kolom dengan menghapus spasi ekstra di awal/akhir
            df.columns = [col.strip() for col in df.columns]
            
            # Ubah nama kolom terakhir menjadi 'Saran dan Masukan' agar lebih singkat
            cols = list(df.columns)
            cols[-1] = "Saran dan Masukan"
            df.columns = cols
            
            # Tambahkan kolom Tahun
            df['Tahun'] = year
            
            # Konversi dataframe ke list of dicts
            records = df.to_dict('records')
            all_data.extend(records)
        except Exception as e:
            print(f"Error reading {filename}: {e}")

# Bersihkan nilai NaN menjadi string kosong atau 0
for record in all_data:
    for key, value in record.items():
        if pd.isna(value):
            record[key] = ""
            
# Tulis ke JSON
with open(output_file, 'w', encoding='utf-8') as f:
    json.dump(all_data, f, ensure_ascii=False, indent=2)

print(f"Berhasil memproses {len(all_data)} baris data dan menyimpan ke {output_file}")
