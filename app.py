from flask import Flask, render_template, request, send_file, jsonify
from flask_cors import CORS
import os
from werkzeug.utils import secure_filename
import PyPDF2
from PyPDF2 import PdfReader, PdfWriter
from PIL import Image
import io
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import letter
import img2pdf
from datetime import datetime

# Google AI opsiyonel import
try:
    import google.generativeai as genai
    GOOGLE_AI_AVAILABLE = True
except ImportError:
    GOOGLE_AI_AVAILABLE = False
    genai = None

app = Flask(__name__)
CORS(app)

# Yapılandırma
UPLOAD_FOLDER = 'uploads'
OUTPUT_FOLDER = 'outputs'
ALLOWED_EXTENSIONS = {'pdf', 'png', 'jpg', 'jpeg'}

app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
app.config['OUTPUT_FOLDER'] = OUTPUT_FOLDER
app.config['MAX_CONTENT_LENGTH'] = 50 * 1024 * 1024  # 50MB max

# Klasörleri oluştur
os.makedirs(UPLOAD_FOLDER, exist_ok=True)
os.makedirs(OUTPUT_FOLDER, exist_ok=True)

def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

def cleanup_old_files():
    """Eski dosyaları temizle"""
    for folder in [UPLOAD_FOLDER, OUTPUT_FOLDER]:
        for filename in os.listdir(folder):
            filepath = os.path.join(folder, filename)
            if os.path.isfile(filepath):
                # 1 saatten eski dosyaları sil
                if (datetime.now().timestamp() - os.path.getmtime(filepath)) > 3600:
                    try:
                        os.remove(filepath)
                    except:
                        pass

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/merge', methods=['POST'])
def merge_pdfs():
    """PDF dosyalarını birleştir"""
    try:
        if 'files[]' not in request.files:
            return jsonify({'error': 'Dosya bulunamadı'}), 400
        
        files = request.files.getlist('files[]')
        if len(files) < 2:
            return jsonify({'error': 'En az 2 PDF dosyası gerekli'}), 400
        
        pdf_writer = PdfWriter()
        
        for file in files:
            if file and allowed_file(file.filename):
                pdf_reader = PdfReader(file)
                for page in pdf_reader.pages:
                    pdf_writer.add_page(page)
        
        output_filename = f'birlestirilmis_{datetime.now().strftime("%Y%m%d_%H%M%S")}.pdf'
        output_path = os.path.join(app.config['OUTPUT_FOLDER'], output_filename)
        
        with open(output_path, 'wb') as output_file:
            pdf_writer.write(output_file)
        
        return send_file(output_path, as_attachment=True, download_name=output_filename)
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/split', methods=['POST'])
def split_pdf():
    """PDF'yi sayfalara ayır"""
    try:
        if 'file' not in request.files:
            return jsonify({'error': 'Dosya bulunamadı'}), 400
        
        file = request.files['file']
        pages = request.form.get('pages', 'all')  # 'all' veya '1,3,5' formatında
        
        if file and allowed_file(file.filename):
            pdf_reader = PdfReader(file)
            total_pages = len(pdf_reader.pages)
            
            if pages == 'all':
                page_list = range(total_pages)
            else:
                page_list = [int(p.strip()) - 1 for p in pages.split(',')]
            
            pdf_writer = PdfWriter()
            for page_num in page_list:
                if 0 <= page_num < total_pages:
                    pdf_writer.add_page(pdf_reader.pages[page_num])
            
            output_filename = f'ayrilmis_{datetime.now().strftime("%Y%m%d_%H%M%S")}.pdf'
            output_path = os.path.join(app.config['OUTPUT_FOLDER'], output_filename)
            
            with open(output_path, 'wb') as output_file:
                pdf_writer.write(output_file)
            
            return send_file(output_path, as_attachment=True, download_name=output_filename)
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/compress', methods=['POST'])
def compress_pdf():
    """PDF'yi sıkıştır"""
    try:
        if 'file' not in request.files:
            return jsonify({'error': 'Dosya bulunamadı'}), 400
        
        file = request.files['file']
        
        if file and allowed_file(file.filename):
            pdf_reader = PdfReader(file)
            pdf_writer = PdfWriter()
            
            for page in pdf_reader.pages:
                page.compress_content_streams()
                pdf_writer.add_page(page)
            
            output_filename = f'sikistirilmis_{datetime.now().strftime("%Y%m%d_%H%M%S")}.pdf'
            output_path = os.path.join(app.config['OUTPUT_FOLDER'], output_filename)
            
            with open(output_path, 'wb') as output_file:
                pdf_writer.write(output_file)
            
            original_size = len(file.read())
            file.seek(0)
            compressed_size = os.path.getsize(output_path)
            
            return send_file(output_path, as_attachment=True, download_name=output_filename)
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/encrypt', methods=['POST'])
def encrypt_pdf():
    """PDF'ye şifre ekle"""
    try:
        if 'file' not in request.files:
            return jsonify({'error': 'Dosya bulunamadı'}), 400
        
        file = request.files['file']
        password = request.form.get('password', '')
        
        if not password:
            return jsonify({'error': 'Şifre gerekli'}), 400
        
        if file and allowed_file(file.filename):
            pdf_reader = PdfReader(file)
            pdf_writer = PdfWriter()
            
            for page in pdf_reader.pages:
                pdf_writer.add_page(page)
            
            pdf_writer.encrypt(password)
            
            output_filename = f'sifrelenmis_{datetime.now().strftime("%Y%m%d_%H%M%S")}.pdf'
            output_path = os.path.join(app.config['OUTPUT_FOLDER'], output_filename)
            
            with open(output_path, 'wb') as output_file:
                pdf_writer.write(output_file)
            
            return send_file(output_path, as_attachment=True, download_name=output_filename)
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/decrypt', methods=['POST'])
def decrypt_pdf():
    """PDF şifresini kaldır"""
    try:
        if 'file' not in request.files:
            return jsonify({'error': 'Dosya bulunamadı'}), 400
        
        file = request.files['file']
        password = request.form.get('password', '')
        
        if file and allowed_file(file.filename):
            pdf_reader = PdfReader(file)
            
            if pdf_reader.is_encrypted:
                if not password:
                    return jsonify({'error': 'Şifre gerekli'}), 400
                
                if not pdf_reader.decrypt(password):
                    return jsonify({'error': 'Yanlış şifre'}), 400
            
            pdf_writer = PdfWriter()
            for page in pdf_reader.pages:
                pdf_writer.add_page(page)
            
            output_filename = f'sifresiz_{datetime.now().strftime("%Y%m%d_%H%M%S")}.pdf'
            output_path = os.path.join(app.config['OUTPUT_FOLDER'], output_filename)
            
            with open(output_path, 'wb') as output_file:
                pdf_writer.write(output_file)
            
            return send_file(output_path, as_attachment=True, download_name=output_filename)
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/rotate', methods=['POST'])
def rotate_pdf():
    """PDF sayfalarını döndür"""
    try:
        if 'file' not in request.files:
            return jsonify({'error': 'Dosya bulunamadı'}), 400
        
        file = request.files['file']
        angle = int(request.form.get('angle', 90))
        
        if file and allowed_file(file.filename):
            pdf_reader = PdfReader(file)
            pdf_writer = PdfWriter()
            
            for page in pdf_reader.pages:
                page.rotate(angle)
                pdf_writer.add_page(page)
            
            output_filename = f'dondurulmus_{datetime.now().strftime("%Y%m%d_%H%M%S")}.pdf'
            output_path = os.path.join(app.config['OUTPUT_FOLDER'], output_filename)
            
            with open(output_path, 'wb') as output_file:
                pdf_writer.write(output_file)
            
            return send_file(output_path, as_attachment=True, download_name=output_filename)
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/delete-pages', methods=['POST'])
def delete_pages():
    """PDF'den sayfa sil"""
    try:
        if 'file' not in request.files:
            return jsonify({'error': 'Dosya bulunamadı'}), 400
        
        file = request.files['file']
        pages_to_delete = request.form.get('pages', '')
        
        if not pages_to_delete:
            return jsonify({'error': 'Silinecek sayfalar belirtilmedi'}), 400
        
        if file and allowed_file(file.filename):
            pdf_reader = PdfReader(file)
            pdf_writer = PdfWriter()
            
            pages_to_delete_list = [int(p.strip()) - 1 for p in pages_to_delete.split(',')]
            
            for i, page in enumerate(pdf_reader.pages):
                if i not in pages_to_delete_list:
                    pdf_writer.add_page(page)
            
            output_filename = f'duzenlenmis_{datetime.now().strftime("%Y%m%d_%H%M%S")}.pdf'
            output_path = os.path.join(app.config['OUTPUT_FOLDER'], output_filename)
            
            with open(output_path, 'wb') as output_file:
                pdf_writer.write(output_file)
            
            return send_file(output_path, as_attachment=True, download_name=output_filename)
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/add-watermark', methods=['POST'])
def add_watermark():
    """PDF'ye filigran ekle"""
    try:
        if 'file' not in request.files:
            return jsonify({'error': 'Dosya bulunamadı'}), 400
        
        file = request.files['file']
        watermark_text = request.form.get('text', 'WATERMARK')
        
        if file and allowed_file(file.filename):
            # Filigran PDF'i oluştur
            packet = io.BytesIO()
            can = canvas.Canvas(packet, pagesize=letter)
            can.setFillColorRGB(0.5, 0.5, 0.5, alpha=0.3)
            can.setFont("Helvetica", 50)
            can.saveState()
            can.translate(300, 400)
            can.rotate(45)
            can.drawCentredString(0, 0, watermark_text)
            can.restoreState()
            can.save()
            
            packet.seek(0)
            watermark_pdf = PdfReader(packet)
            watermark_page = watermark_pdf.pages[0]
            
            pdf_reader = PdfReader(file)
            pdf_writer = PdfWriter()
            
            for page in pdf_reader.pages:
                page.merge_page(watermark_page)
                pdf_writer.add_page(page)
            
            output_filename = f'filigranli_{datetime.now().strftime("%Y%m%d_%H%M%S")}.pdf'
            output_path = os.path.join(app.config['OUTPUT_FOLDER'], output_filename)
            
            with open(output_path, 'wb') as output_file:
                pdf_writer.write(output_file)
            
            return send_file(output_path, as_attachment=True, download_name=output_filename)
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/image-to-pdf', methods=['POST'])
def image_to_pdf():
    """Resimleri PDF'ye dönüştür"""
    try:
        if 'files[]' not in request.files:
            return jsonify({'error': 'Dosya bulunamadı'}), 400
        
        files = request.files.getlist('files[]')
        
        images = []
        for file in files:
            if file and allowed_file(file.filename):
                images.append(file.read())
        
        output_filename = f'resimden_{datetime.now().strftime("%Y%m%d_%H%M%S")}.pdf'
        output_path = os.path.join(app.config['OUTPUT_FOLDER'], output_filename)
        
        with open(output_path, 'wb') as f:
            f.write(img2pdf.convert(images))
        
        return send_file(output_path, as_attachment=True, download_name=output_filename)
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/get-info', methods=['POST'])
def get_pdf_info():
    """PDF bilgilerini al"""
    try:
        if 'file' not in request.files:
            return jsonify({'error': 'Dosya bulunamadı'}), 400
        
        file = request.files['file']
        
        if file and allowed_file(file.filename):
            pdf_reader = PdfReader(file)
            
            info = {
                'sayfa_sayisi': len(pdf_reader.pages),
                'sifrelenmis': pdf_reader.is_encrypted,
                'metadata': {}
            }
            
            if pdf_reader.metadata:
                info['metadata'] = {
                    'baslik': pdf_reader.metadata.get('/Title', 'Bilinmiyor'),
                    'yazar': pdf_reader.metadata.get('/Author', 'Bilinmiyor'),
                    'konu': pdf_reader.metadata.get('/Subject', 'Bilinmiyor'),
                }
            
            return jsonify(info)
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/edit-metadata', methods=['POST'])
def edit_metadata():
    """PDF metadata'sını düzenle (yazar, başlık, konu)"""  
    try:
        if 'file' not in request.files:
            return jsonify({'error': 'Dosya bulunamadı'}), 400
        
        file = request.files['file']
        author = request.form.get('author', '')
        title = request.form.get('title', '')
        subject = request.form.get('subject', '')
        
        if file and allowed_file(file.filename):
            pdf_reader = PdfReader(file)
            pdf_writer = PdfWriter()
            
            # Tüm sayfaları kopyala
            for page in pdf_reader.pages:
                pdf_writer.add_page(page)
            
            # Metadata'yı güncelle
            metadata = {}
            if author:
                metadata['/Author'] = author
            if title:
                metadata['/Title'] = title
            if subject:
                metadata['/Subject'] = subject
            
            # Mevcut metadata'yı koru ve yenilerini ekle
            if pdf_reader.metadata:
                for key in pdf_reader.metadata:
                    if key not in metadata:
                        metadata[key] = pdf_reader.metadata[key]
            
            pdf_writer.add_metadata(metadata)
            
            output_filename = f'duzenlenmis_{datetime.now().strftime("%Y%m%d_%H%M%S")}.pdf'
            output_path = os.path.join(app.config['OUTPUT_FOLDER'], output_filename)
            
            with open(output_path, 'wb') as output_file:
                pdf_writer.write(output_file)
            
            return send_file(output_path, as_attachment=True, download_name=output_filename)
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/add-comment', methods=['POST'])
def add_comment():
    """PDF'ye açıklama/not ekle"""
    try:
        if 'file' not in request.files:
            return jsonify({'error': 'Dosya bulunamadı'}), 400
        
        file = request.files['file']
        comment_text = request.form.get('comment', '')
        page_num = int(request.form.get('page', 1)) - 1
        
        if not comment_text:
            return jsonify({'error': 'Açıklama metni gerekli'}), 400
        
        if file and allowed_file(file.filename):
            # Önce mevcut PDF'yi oku
            pdf_reader = PdfReader(file)
            pdf_writer = PdfWriter()
            
            # Tüm sayfaları kopyala
            for page in pdf_reader.pages:
                pdf_writer.add_page(page)
            
            # Metadata'ya not ekle
            if pdf_writer.metadata:
                metadata = pdf_writer.metadata
            else:
                metadata = {}
            
            metadata['/Subject'] = comment_text
            pdf_writer.add_metadata(metadata)
            
            output_filename = f'aciklamali_{datetime.now().strftime("%Y%m%d_%H%M%S")}.pdf'
            output_path = os.path.join(app.config['OUTPUT_FOLDER'], output_filename)
            
            with open(output_path, 'wb') as output_file:
                pdf_writer.write(output_file)
            
            return send_file(output_path, as_attachment=True, download_name=output_filename)
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/add-text', methods=['POST'])
def add_text():
    """PDF'ye metin ekle - Çoklu metin desteği ile"""
    try:
        if 'file' not in request.files:
            return jsonify({'error': 'Dosya bulunamadı'}), 400
        
        file = request.files['file']
        
        # Yeni format: JSON array olarak gelen metinler
        texts_json = request.form.get('texts')
        
        if texts_json:
            # Çoklu metin ekleme (PDF viewer'dan gelen)
            import json
            texts_data = json.loads(texts_json)
            
            if not texts_data:
                return jsonify({'error': 'En az bir metin gerekli'}), 400
            
            if file and allowed_file(file.filename):
                pdf_reader = PdfReader(file)
                pdf_writer = PdfWriter()
                
                # Her sayfa için metinleri grupla
                page_texts = {}
                for text_data in texts_data:
                    page_idx = text_data['page'] - 1
                    if page_idx not in page_texts:
                        page_texts[page_idx] = []
                    page_texts[page_idx].append(text_data)
                
                # Her sayfayı işle
                for i, page in enumerate(pdf_reader.pages):
                    if i in page_texts:
                        # Bu sayfaya eklenecek metinler var
                        # Sayfa boyutunu al
                        page_width = float(page.mediabox.width)
                        page_height = float(page.mediabox.height)
                        
                        packet = io.BytesIO()
                        can = canvas.Canvas(packet, pagesize=(page_width, page_height))
                        
                        for text_data in page_texts[i]:
                            text_str = text_data.get('text', '').strip()
                            if not text_str:  # Boş metni atla
                                continue
                                
                            print(f"Adding text: '{text_str}' at ({text_data.get('x')}, {text_data.get('y')}) on page {i+1}")
                            
                            # Renk ayarla
                            color = text_data.get('color', '#000000')
                            r = int(color[1:3], 16) / 255
                            g = int(color[3:5], 16) / 255
                            b = int(color[5:7], 16) / 255
                            can.setFillColorRGB(r, g, b)
                            
                            # Font ayarla
                            font = text_data.get('font', 'Arial')
                            font_map = {
                                'Arial': 'Helvetica',
                                'Times New Roman': 'Times-Roman',
                                'Courier New': 'Courier',
                                'Verdana': 'Helvetica'
                            }
                            pdf_font = font_map.get(font, 'Helvetica')
                            can.setFont(pdf_font, text_data.get('size', 16))
                            
                            # Metin çiz (Y koordinatını ters çevir - PDF koordinat sistemi)
                            x = float(text_data.get('x', 100))
                            y = page_height - float(text_data.get('y', 100))
                            can.drawString(x, y, text_str)
                        
                        can.save()
                        packet.seek(0)
                        overlay_pdf = PdfReader(packet)
                        
                        page.merge_page(overlay_pdf.pages[0])
                    
                    pdf_writer.add_page(page)
                
                output_filename = f'duzenlenmis_{datetime.now().strftime("%Y%m%d_%H%M%S")}.pdf'
                output_path = os.path.join(app.config['OUTPUT_FOLDER'], output_filename)
                
                with open(output_path, 'wb') as output_file:
                    pdf_writer.write(output_file)
                
                return send_file(output_path, as_attachment=True, download_name=output_filename)
        else:
            # Eski format: Tek metin ekleme (geriye dönük uyumluluk)
            text = request.form.get('text', '')
            x = int(request.form.get('x', 100))
            y = int(request.form.get('y', 700))
            page_num = int(request.form.get('page', 1)) - 1
            font_size = int(request.form.get('font_size', 12))
            
            if not text:
                return jsonify({'error': 'Metin gerekli'}), 400
            
            if file and allowed_file(file.filename):
                packet = io.BytesIO()
                can = canvas.Canvas(packet, pagesize=letter)
                can.setFont("Helvetica", font_size)
                can.drawString(x, y, text)
                can.save()
                
                packet.seek(0)
                overlay_pdf = PdfReader(packet)
                
                pdf_reader = PdfReader(file)
                pdf_writer = PdfWriter()
                
                for i, page in enumerate(pdf_reader.pages):
                    if i == page_num:
                        page.merge_page(overlay_pdf.pages[0])
                    pdf_writer.add_page(page)
                
                output_filename = f'metinli_{datetime.now().strftime("%Y%m%d_%H%M%S")}.pdf'
                output_path = os.path.join(app.config['OUTPUT_FOLDER'], output_filename)
                
                with open(output_path, 'wb') as output_file:
                    pdf_writer.write(output_file)
                
                return send_file(output_path, as_attachment=True, download_name=output_filename)
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/add-signature', methods=['POST'])
def add_signature():
    """PDF'ye imza ekle"""
    try:
        if 'file' not in request.files:
            return jsonify({'error': 'Dosya bulunamadı'}), 400
        
        file = request.files['file']
        signature_text = request.form.get('signature', '')
        page_num = int(request.form.get('page', 1)) - 1
        
        if not signature_text:
            return jsonify({'error': 'İmza metni gerekli'}), 400
        
        if file and allowed_file(file.filename):
            # İmza overlay PDF'i oluştur
            packet = io.BytesIO()
            can = canvas.Canvas(packet, pagesize=letter)
            can.setFont("Helvetica-Oblique", 18)
            can.setFillColorRGB(0, 0, 0.8)
            can.drawString(400, 50, signature_text)
            can.setFont("Helvetica", 8)
            can.drawString(400, 35, datetime.now().strftime("%d.%m.%Y %H:%M"))
            can.save()
            
            packet.seek(0)
            signature_pdf = PdfReader(packet)
            
            pdf_reader = PdfReader(file)
            pdf_writer = PdfWriter()
            
            for i, page in enumerate(pdf_reader.pages):
                if i == page_num:
                    page.merge_page(signature_pdf.pages[0])
                pdf_writer.add_page(page)
            
            output_filename = f'imzali_{datetime.now().strftime("%Y%m%d_%H%M%S")}.pdf'
            output_path = os.path.join(app.config['OUTPUT_FOLDER'], output_filename)
            
            with open(output_path, 'wb') as output_file:
                pdf_writer.write(output_file)
            
            return send_file(output_path, as_attachment=True, download_name=output_filename)
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/crop-pages', methods=['POST'])
def crop_pages():
    """PDF sayfalarını kırp"""
    try:
        if 'file' not in request.files:
            return jsonify({'error': 'Dosya bulunamadı'}), 400
        
        file = request.files['file']
        margin = int(request.form.get('margin', 50))
        
        if file and allowed_file(file.filename):
            pdf_reader = PdfReader(file)
            pdf_writer = PdfWriter()
            
            for page in pdf_reader.pages:
                # Sayfayı kırp (her yönden margin kadar)
                page.mediabox.lower_left = (margin, margin)
                page.mediabox.upper_right = (
                    float(page.mediabox.right) - margin,
                    float(page.mediabox.top) - margin
                )
                pdf_writer.add_page(page)
            
            output_filename = f'kirpilmis_{datetime.now().strftime("%Y%m%d_%H%M%S")}.pdf'
            output_path = os.path.join(app.config['OUTPUT_FOLDER'], output_filename)
            
            with open(output_path, 'wb') as output_file:
                pdf_writer.write(output_file)
            
            return send_file(output_path, as_attachment=True, download_name=output_filename)
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/ai-chat', methods=['POST'])
def ai_chat():
    """PDF ile AI sohbet - özet, soru-cevap, analiz"""
    try:
        # Google AI kontrolü
        if not GOOGLE_AI_AVAILABLE:
            return jsonify({'error': 'AI özelliği bu sürümde mevcut değil. Lütfen kaynak koddan çalıştırın.'}), 400
        
        # API key kontrolü
        api_key = request.form.get('api_key', '')
        if not api_key:
            return jsonify({'error': 'Lütfen Gemini API Key girin'}), 400
        
        print(f"API Key received: {api_key[:10]}...")
        
        # Gemini AI yapılandırması
        genai.configure(api_key=api_key)
        
        # Yeni model isimlerini dene
        model_names = [
            'gemini-1.5-flash',
            'gemini-1.5-pro',
            'gemini-1.0-pro',
            'models/gemini-1.5-flash'
        ]
        
        model = None
        for model_name in model_names:
            try:
                model = genai.GenerativeModel(model_name)
                break
            except:
                continue
        
        if model is None:
            model = genai.GenerativeModel('gemini-1.5-flash')
        
        message = request.form.get('message', '')
        pdf_text = request.form.get('pdf_text', '')
        
        print(f"Message: {message}")
        print(f"PDF text length: {len(pdf_text) if pdf_text else 0}")
        
        if not message:
            return jsonify({'error': 'Mesaj gerekli'}), 400
        
        # PDF metni varsa context olarak ekle
        if pdf_text:
            prompt = f"""Aşağıdaki PDF belgesinin içeriğine göre soruyu yanıtla:

PDF İçeriği:
{pdf_text[:50000]}

Soru: {message}

Lütfen Türkçe yanıt ver."""
        else:
            prompt = message
        
        print("Generating AI response...")
        # AI yanıtı al
        response = model.generate_content(prompt)
        print("AI response generated successfully")
        
        return jsonify({
            'response': response.text,
            'status': 'success'
        })
    
    except Exception as e:
        import traceback
        print(f"AI Chat Error: {str(e)}")
        print(traceback.format_exc())
        return jsonify({'error': f'AI hatası: {str(e)}'}), 500

@app.route('/api/test-api-key', methods=['POST'])
def test_api_key():
    """API key'in geçerli olup olmadığını test et"""
    try:
        api_key = request.form.get('api_key', '')
        if not api_key:
            return jsonify({'error': 'API Key gerekli', 'valid': False}), 400
        
        print(f"Testing API Key: {api_key[:10]}...")
        
        # Gemini AI yapılandırması
        genai.configure(api_key=api_key)
        
        # Yeni model isimlerini dene
        model_names = [
            'gemini-1.5-flash',
            'gemini-1.5-pro',
            'gemini-1.0-pro',
            'models/gemini-1.5-flash',
            'models/gemini-1.5-pro'
        ]
        
        model = None
        last_error = None
        
        for model_name in model_names:
            try:
                print(f"Trying model: {model_name}")
                model = genai.GenerativeModel(model_name)
                response = model.generate_content("Hi")
                print(f"Success with model: {model_name}")
                break
            except Exception as e:
                last_error = str(e)
                print(f"Failed with {model_name}: {e}")
                continue
        
        if model is None:
            raise Exception(f"Hiçbir model çalışmadı. Son hata: {last_error}")
        
        print("Test successful!")
        # Başarılı ise API key geçerli
        return jsonify({
            'valid': True,
            'message': 'API Key geçerli!'
        })
    
    except Exception as e:
        import traceback
        error_msg = str(e)
        print(f"API Key Test Error: {error_msg}")
        print(traceback.format_exc())
        
        if 'API_KEY_INVALID' in error_msg or '400' in error_msg or 'not valid' in error_msg.lower():
            return jsonify({
                'valid': False,
                'error': 'API Key geçersiz! Lütfen Google AI Studio\'dan yeni bir key alın.'
            }), 400
        elif '404' in error_msg or 'not found' in error_msg.lower():
            return jsonify({
                'valid': False,
                'error': 'Model bulunamadı. API Key geçerli ancak model erişimi kısıtlı olabilir.'
            }), 400
        else:
            return jsonify({
                'valid': False,
                'error': f'Test hatası: {error_msg}'
            }), 500

@app.route('/api/extract-text', methods=['POST'])
def extract_text():
    """PDF'den metin çıkar"""
    try:
        if 'file' not in request.files:
            return jsonify({'error': 'Dosya bulunamadı'}), 400
        
        file = request.files['file']
        
        if file and allowed_file(file.filename):
            pdf_reader = PdfReader(file)
            
            # Tüm sayfalardan metni çıkar
            full_text = ""
            for page_num, page in enumerate(pdf_reader.pages, 1):
                text = page.extract_text()
                if text:
                    full_text += f"\n--- Sayfa {page_num} ---\n{text}"
            
            return jsonify({
                'text': full_text,
                'page_count': len(pdf_reader.pages),
                'status': 'success'
            })
        else:
            return jsonify({'error': 'Geçersiz dosya'}), 400
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    cleanup_old_files()
    print("=" * 50)
    print("PDF Master Suite başlatılıyor...")
    print("Tarayıcınızda şu adrese gidin: http://127.0.0.1:5000")
    print("Kapatmak için Ctrl+C basın")
    print("=" * 50)
    app.run(debug=False, port=5000, host='127.0.0.1')
