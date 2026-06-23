"""
generate_qr.py
----------------------------------------
Script kecil untuk membuat QR Code yang akan mengarah ke link
web ulang tahun kamu (setelah web-nya di-upload/online).

CARA PAKAI:
1. Install library qrcode (sekali saja):
   pip install qrcode[pil] --break-system-packages

2. Ganti nilai LINK_WEB di bawah ini dengan link web kamu
   yang sudah online (lihat README.md bagian "Upload web ke internet").

3. Jalankan:
   python generate_qr.py

4. File "qr_ulang_tahun.png" akan muncul di folder ini.
   Print atau kirim gambar itu — saat di-scan, akan langsung
   membuka web ulang tahun kamu.
"""

import qrcode

# 👉 GANTI link ini dengan link web kamu yang sudah online
LINK_WEB = "https://soft-figolla-453d7c.netlify.app"

qr = qrcode.QRCode(
    version=1,
    error_correction=qrcode.constants.ERROR_CORRECT_H,
    box_size=12,
    border=4,
)
qr.add_data(LINK_WEB)
qr.make(fit=True)

img = qr.make_image(fill_color="#7A2E3A", back_color="#FBF2EC")
img.save("qr_ulang_tahun.png")

print("✅ QR Code berhasil dibuat: qr_ulang_tahun.png")
print(f"   Mengarah ke: {LINK_WEB}")
