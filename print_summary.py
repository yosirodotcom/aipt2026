import json
import pandas as pd
from tabulate import tabulate

def print_pretty_summary():
    try:
        with open('dashboard/public/data/survey_data.json', 'r', encoding='utf-8') as f:
            data = json.load(f)
    except FileNotFoundError:
        print("Error: File survey_data.json tidak ditemukan.")
        return

    df = pd.DataFrame(data)
    attributes = [
        'Kesesuaian program dengan kebutuhan mitra',
        'Kejelasan ruang lingkup kerja sama',
        'Profesionalisme tim pelaksana',
        'Ketepatan waktu pelaksanaan',
        'Kemudahan berkomunikasi',
        'Respons terhadap permasalahan',
        'Manfaat program bagi institusi mitra',
        'Dampak terhadap peningkatan kapasitas SDM',
        'Komitmen keberlanjutan kerja sama',
        'Kepuasan secara keseluruhan'
    ]

    for attr in attributes:
        df[attr] = pd.to_numeric(df[attr], errors='coerce')

    print("\n" + "="*80)
    print("      SUMMARY DATA ANALISIS KEPUASAN MITRA (2024-2026)")
    print("="*80)

    # 1. Trend Tahunan
    print("\n[ 1. TREN KEPUASAN TAHUNAN ]")
    trend = df.groupby('Tahun')['Kepuasan secara keseluruhan'].agg(['mean', 'count']).reset_index()
    trend.columns = ['Tahun', 'Rata-rata Skor', 'Total Responden']
    print(tabulate(trend, headers='keys', tablefmt='grid', showindex=False, floatfmt=".2f"))

    # 2. Skor per Indikator
    print("\n[ 2. RATA-RATA SKOR PER INDIKATOR (AGREGAT) ]")
    indicator_avg = df[attributes].mean().reset_index()
    indicator_avg.columns = ['Indikator Kepuasan', 'Rata-rata Skor']
    print(tabulate(indicator_avg, headers='keys', tablefmt='grid', showindex=False, floatfmt=".2f"))

    # 3. Distribusi Frekuensi
    print("\n[ 3. DISTRIBUSI FREKUENSI JAWABAN (AGREGAT) ]")
    freq_list = []
    for attr in attributes:
        counts = df[attr].value_counts().reindex([1, 2, 3, 4], fill_value=0)
        freq_list.append({
            'Indikator': attr[:40] + "..." if len(attr) > 40 else attr, 
            'Skala 1': int(counts[1]), 
            'Skala 2': int(counts[2]), 
            'Skala 3': int(counts[3]), 
            'Skala 4': int(counts[4])
        })
    print(tabulate(freq_list, headers='keys', tablefmt='grid', showindex=False))

    # 4. Per Kategori
    print("\n[ 4. ANALISIS KEPUASAN BERDASARKAN KATEGORI MITRA (SELURUH KATEGORI) ]")
    cat_avg = df.groupby('Bidang Usaha')['Kepuasan secara keseluruhan'].agg(['mean', 'count']).reset_index().sort_values('count', ascending=False)
    cat_avg.columns = ['Kategori Bidang Usaha', 'Rata-rata Skor', 'Responden']
    print(tabulate(cat_avg, headers='keys', tablefmt='grid', showindex=False, floatfmt=".2f"))

    print("\n" + "="*80)
    print("  Data ini siap disalin untuk analisis lebih lanjut.")
    print("="*80 + "\n")

if __name__ == "__main__":
    print_pretty_summary()
