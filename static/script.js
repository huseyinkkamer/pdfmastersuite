console.log('Script.js loading started...');

let currentOperation = '';
let currentLanguage = 'tr';

// Çeviri metinleri
const translations = {
    tr: {
        mainTitle: 'PDF MASTER SUİTE',
        subTitle: 'KURUMSAL DÜZEYDE PDF YÖNETİM PLATFORMU',
        tagline: 'Gelişmiş düzenleme, dönüştürme ve güvenlik araçlarıyla belgelerinizi profesyonelce yönetin',
        startTool: 'ARACI BAŞLAT',
        tools: {
            aiChat: { title: "🤖 AI Asistan", desc: "PDF'nizi yapay zeka ile analiz edin" },
            comment: { title: "PDF'ye Açıklama Ekle", desc: "PDF'ye notlar ve açıklamalar ekleyin" },
            editText: { title: "PDF'yi düzenle", desc: "PDF'ye metin ekleyin ve düzenleyin" },
            sign: { title: "PDF'yi imzala", desc: "Belgelerinize dijital imza ekleyin" },
            imageToPdf: { title: "Belgeyi Dönüştür", desc: "Resimleri PDF'ye dönüştürün" },
            merge: { title: "Belgeleri Birleştir", desc: "Birden fazla PDF'yi tek dosyada birleştirin" },
            compress: { title: "PDF'yi sıkıştır", desc: "PDF boyutunu azaltın" },
            split: { title: "Belgeleri Böl", desc: "PDF'den sayfaları ayırın ve çıkarın" },
            rotate: { title: "Sayfaları Düzenle", desc: "PDF sayfalarını döndürün veya düzenleyin" },
            delete: { title: "PDF'yi Düzenle", desc: "Sayfaları ekleyin, çıkarın veya düzenleyin" },
            encrypt: { title: "Şifre Koruması", desc: "PDF'nizi şifre ile güvenli hale getirin" },
            decrypt: { title: "PDF'in kilidini aç", desc: "Şifreli PDF'lerin kilidini açın" },
            watermark: { title: "Filigran Ekle", desc: "PDF'lerinize özel filigran ekleyin" },
            rotatePages: { title: "Sayfaları Döndür", desc: "Sayfaları 90°, 180° veya 270° döndürün" },
            deletePages: { title: "Sayfaları Sil", desc: "İstenmeyen sayfaları belgeden kaldırın" },
            crop: { title: "Sayfaları Kırp", desc: "PDF sayfalarının kenarlarını kırpın" },
            info: { title: "PDF Bilgisi", desc: "Belge hakkında detaylı bilgi alın" }
        }
    },
    en: {
        mainTitle: 'PDF MASTER SUITE',
        subTitle: 'CORPORATE LEVEL PDF MANAGEMENT PLATFORM',
        tagline: 'Manage your documents professionally with advanced editing, conversion and security tools',
        startTool: 'START TOOL',
        tools: {
            aiChat: { title: "🤖 AI Assistant", desc: "Analyze your PDF with artificial intelligence" },
            comment: { title: "Add Comments to PDF", desc: "Add notes and comments to PDF" },
            editText: { title: "Edit PDF", desc: "Add and edit text in PDF" },
            sign: { title: "Sign PDF", desc: "Add digital signature to your documents" },
            imageToPdf: { title: "Convert Document", desc: "Convert images to PDF" },
            merge: { title: "Merge Documents", desc: "Merge multiple PDFs into single file" },
            compress: { title: "Compress PDF", desc: "Reduce PDF file size" },
            split: { title: "Split Documents", desc: "Separate and extract pages from PDF" },
            rotate: { title: "Organize Pages", desc: "Rotate or organize PDF pages" },
            delete: { title: "Edit PDF", desc: "Add, remove or edit pages" },
            encrypt: { title: "Password Protection", desc: "Secure your PDF with password" },
            decrypt: { title: "Unlock PDF", desc: "Unlock encrypted PDFs" },
            watermark: { title: "Add Watermark", desc: "Add custom watermark to your PDFs" },
            rotatePages: { title: "Rotate Pages", desc: "Rotate pages 90°, 180° or 270°" },
            deletePages: { title: "Delete Pages", desc: "Remove unwanted pages from document" },
            crop: { title: "Crop Pages", desc: "Crop edges of PDF pages" },
            info: { title: "PDF Information", desc: "Get detailed information about document" }
        }
    }
};

// UI dilini güncelle
function updateUILanguage(lang) {
    const t = translations[lang];
    
    // Header metinleri
    const h1 = document.querySelector('.header-text h1');
    const subtitle = document.querySelector('.header-text .subtitle');
    const tagline = document.querySelector('header > .tagline');
    
    if (h1) h1.textContent = t.mainTitle;
    if (subtitle) subtitle.textContent = t.subTitle;
    if (tagline) tagline.textContent = t.tagline;
    
    // Tool kartları
    const toolCards = document.querySelectorAll('.tool-card');
    const toolKeys = Object.keys(t.tools);
    
    toolCards.forEach((card, index) => {
        if (toolKeys[index]) {
            const tool = t.tools[toolKeys[index]];
            const h3 = card.querySelector('h3');
            const p = card.querySelector('p');
            const actionSpan = card.querySelector('.card-action span');
            
            if (h3) h3.textContent = tool.title;
            if (p) p.textContent = tool.desc;
            if (actionSpan) actionSpan.textContent = t.startTool;
        }
    });
}

// Dil değiştirme
function changeLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('language', lang);
    
    // Aktif buton stilini güncelle
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.lang === lang) {
            btn.classList.add('active');
        }
    });
    
    // UI dilini güncelle
    updateUILanguage(lang);
}

// Tema yönetimi
function toggleTheme() {
    console.log('toggleTheme called!');
    const body = document.body;
    const cordPull = document.getElementById('cordPull');
    
    // İp çekme animasyonu
    if (cordPull) {
        cordPull.style.animation = 'none';
        setTimeout(() => {
            cordPull.style.animation = 'pullCord 0.4s ease';
        }, 10);
    }
    
    // Tema değişimi
    body.classList.toggle('dark-theme');
    console.log('Dark theme:', body.classList.contains('dark-theme'));
    
    if (body.classList.contains('dark-theme')) {
        localStorage.setItem('theme', 'dark');
    } else {
        localStorage.setItem('theme', 'light');
    }
}

// Sayfa yüklendiğinde çalışacak initialization
function initializeApp() {
    // Dil ayarları
    const savedLang = localStorage.getItem('language') || 'tr';
    currentLanguage = savedLang;
    
    // Dil butonlarını ayarla
    document.querySelectorAll('.lang-btn').forEach(btn => {
        console.log('Lang button found:', btn.dataset.lang);
        if (btn.dataset.lang === savedLang) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
        btn.addEventListener('click', function(e) {
            console.log('Language button clicked:', btn.dataset.lang);
            e.preventDefault();
            e.stopPropagation();
            changeLanguage(btn.dataset.lang);
        });
    });
    
    // Kaydedilmiş dili uygula
    updateUILanguage(savedLang);
    
    // Tema ayarları
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
    }
    
    // Lamba event listener
    const cordPull = document.getElementById('cordPull');
    const deskLamp = document.getElementById('deskLamp');
    
    if (cordPull) {
        console.log('Cord pull element found, adding event listener');
        cordPull.addEventListener('click', function(e) {
            console.log('Cord pull clicked!');
            e.preventDefault();
            e.stopPropagation();
            toggleTheme();
        });
        cordPull.style.cursor = 'pointer';
    } else {
        console.error('Cord pull element not found!');
    }
    
    if (deskLamp) {
        deskLamp.addEventListener('click', function(e) {
            console.log('Desk lamp clicked!');
            e.preventDefault();
            e.stopPropagation();
            toggleTheme();
        });
        deskLamp.style.cursor = 'pointer';
    }
    
    // Tool card'lar için event delegation
    document.querySelectorAll('.tool-card').forEach(card => {
        card.style.cursor = 'pointer';
        card.addEventListener('click', function(e) {
            // onclick attribute varsa onu çalıştır
            const onclickAttr = this.getAttribute('onclick');
            if (onclickAttr) {
                // onclick içindeki operation'ı çıkar (örn: openModal('comment'))
                const match = onclickAttr.match(/openModal\('([^']+)'\)/);
                if (match && match[1]) {
                    openModal(match[1]);
                }
            }
        });
    });
    
    console.log('App initialized successfully');
}

// Sayfa yüklenince çalıştır
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeApp);
} else {
    initializeApp();
}

function openModal(operation) {
    console.log('openModal called with operation:', operation);
    currentOperation = operation;
    const modal = document.getElementById('modal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    
    if (!modal) {
        console.error('Modal element not found!');
        return;
    }
    
    console.log('Modal found, opening...');
    modal.style.display = 'block';
    
    const operations = {
        'comment': {
            title: 'PDF\'ye Açıklama Ekle',
            body: `
                <div class="file-upload-area" id="uploadArea">
                    <div class="upload-icon">
                        <i class="fas fa-cloud-upload-alt"></i>
                    </div>
                    <h4>PDF dosyalarını sürükleyin veya seçin</h4>
                    <p>Sadece .pdf dosyaları desteklenir</p>
                    <input type="file" id="fileInput" accept=".pdf" onchange="handleFileSelect(event)">
                </div>
                <div class="form-group">
                    <label>Açıklama/Not</label>
                    <textarea id="comment" rows="4" placeholder="Açıklama veya notunuzu girin" style="width: 100%; padding: 12px; border: 2px solid #e0e0e0; border-radius: 8px; font-size: 1em;"></textarea>
                </div>
                <div class="form-group">
                    <label>Sayfa Numarası (isteğe bağlı)</label>
                    <input type="number" id="page" placeholder="1" value="1" min="1">
                </div>
                <button class="btn" onclick="processComment()">Açıklama Ekle</button>
                <div id="message"></div>
            `
        },
        'editText': {
            title: 'PDF\'yi Düzenle',
            body: `
                <div class="file-upload-area" id="uploadArea">
                    <div class="upload-icon">
                        <i class="fas fa-cloud-upload-alt"></i>
                    </div>
                    <h4>PDF dosyalarını sürükleyin veya seçin</h4>
                    <p>Sadece .pdf dosyaları desteklenir - Düzenleme için PDF görüntüleyici açılacak</p>
                    <input type="file" id="fileInput" accept=".pdf" onchange="handlePdfForEditing(event)">
                </div>
                <div id="message"></div>
            `
        },
        'aiChat': {
            title: '🤖 AI Asistan',
            body: `
                <div class="file-upload-area" id="uploadArea">
                    <div class="upload-icon">
                        <i class="fas fa-brain"></i>
                    </div>
                    <h4>PDF dosyanızı yükleyin</h4>
                    <p>Yapay zeka ile PDF içeriğinizi analiz edin</p>
                    <input type="file" id="fileInput" accept=".pdf" onchange="handleFileSelect(event)">
                </div>
                <div class="ai-chat-container" id="aiChatContainer" style="display: none;">
                    <div class="chat-messages" id="chatMessages"></div>
                    <div class="chat-input-area">
                        <textarea id="aiQuestion" placeholder="PDF hakkında bir soru sorun..." rows="3"></textarea>
                        <button class="btn" onclick="processAiChat()">
                            <i class="fas fa-paper-plane"></i> Gönder
                        </button>
                    </div>
                </div>
                <div id="message"></div>
            `
        },
        'sign': {
            title: 'PDF\'yi İmzala',
            body: `
                <div class="file-upload-area" id="uploadArea">
                    <div class="upload-icon">
                        <i class="fas fa-cloud-upload-alt"></i>
                    </div>
                    <h4>PDF dosyalarını sürükleyin veya seçin</h4>
                    <p>Sadece .pdf dosyaları desteklenir</p>
                    <input type="file" id="fileInput" accept=".pdf" onchange="handleFileSelect(event)">
                </div>
                <div class="form-group">
                    <label>İmza Metni</label>
                    <input type="text" id="signature" placeholder="Adınız Soyadınız">
                </div>
                <div class="form-group">
                    <label>Hangi Sayfaya İmza Atılacak?</label>
                    <input type="number" id="page" placeholder="1" value="1" min="1">
                </div>
                <button class="btn" onclick="processSign()">İmzala</button>
                <div id="message"></div>
            `
        },
        'crop': {
            title: 'Sayfaları Kırp',
            body: `
                <div class="file-upload-area" id="uploadArea">
                    <div class="upload-icon">
                        <i class="fas fa-cloud-upload-alt"></i>
                    </div>
                    <h4>PDF dosyalarını sürükleyin veya seçin</h4>
                    <p>Sadece .pdf dosyaları desteklenir</p>
                    <input type="file" id="fileInput" accept=".pdf" onchange="handleFileSelect(event)">
                </div>
                <div class="form-group">
                    <label>Kırpma Marjini (piksel)</label>
                    <input type="number" id="margin" placeholder="50" value="50" min="0">
                    <small style="color: #666; display: block; margin-top: 5px;">Her yönden kesilecek alan miktarı</small>
                </div>
                <button class="btn" onclick="processCrop()">Kırp</button>
                <div id="message"></div>
            `
        },
        'rotatePages': {
            title: 'Sayfaları Döndür',
            body: `
                <div class="file-upload-area" id="uploadArea">
                    <div class="upload-icon">
                        <i class="fas fa-cloud-upload-alt"></i>
                    </div>
                    <h4>PDF dosyalarını sürükleyin veya seçin</h4>
                    <p>Sadece .pdf dosyaları desteklenir</p>
                    <input type="file" id="fileInput" accept=".pdf" onchange="handleFileSelect(event)">
                </div>
                <div class="form-group">
                    <label>Dönüş Açısı</label>
                    <select id="angle">
                        <option value="90">90° (Saat Yönünde)</option>
                        <option value="180">180°</option>
                        <option value="270">270° (Saat Yönü Tersine)</option>
                    </select>
                </div>
                <button class="btn" onclick="processRotate()">Döndür</button>
                <div id="message"></div>
            `
        },
        'deletePages': {
            title: 'Sayfaları Sil',
            body: `
                <div class="file-upload-area" id="uploadArea">
                    <div class="upload-icon">
                        <i class="fas fa-cloud-upload-alt"></i>
                    </div>
                    <h4>PDF dosyalarını sürükleyin veya seçin</h4>
                    <p>Sadece .pdf dosyaları desteklenir</p>
                    <input type="file" id="fileInput" accept=".pdf" onchange="handleFileSelect(event)">
                </div>
                <div class="form-group">
                    <label>Silinecek Sayfalar (virgülle ayırın)</label>
                    <input type="text" id="pages" placeholder="Örn: 1,3,5">
                </div>
                <button class="btn" onclick="processDelete()">Sil</button>
                <div id="message"></div>
            `
        },
        'merge': {
            title: 'PDF Dosyalarını Birleştir',
            body: `
                <div class="file-upload-area" id="uploadArea">
                    <div class="upload-icon">
                        <i class="fas fa-cloud-upload-alt"></i>
                    </div>
                    <h4>PDF dosyalarını sürükleyin veya seçin</h4>
                    <p>2 veya daha fazla .pdf dosyası seçin</p>
                    <input type="file" id="fileInput" accept=".pdf" multiple onchange="handleFileSelect(event)">
                </div>
                <button class="btn" onclick="processMerge()">Birleştir</button>
                <div id="message"></div>
            `
        },
        'split': {
            title: 'PDF Dosyasını Böl',
            body: `
                <div class="file-upload-area" id="uploadArea">
                    <div class="upload-icon">
                        <i class="fas fa-cloud-upload-alt"></i>
                    </div>
                    <h4>PDF dosyalarını sürükleyin veya seçin</h4>
                    <p>Sadece .pdf dosyaları desteklenir</p>
                    <input type="file" id="fileInput" accept=".pdf" onchange="handleFileSelect(event)">
                </div>
                <div class="form-group">
                    <label>Sayfalar (virgülle ayırın, örn: 1,3,5 veya "all")</label>
                    <input type="text" id="pages" placeholder="all veya 1,3,5" value="all">
                </div>
                <button class="btn" onclick="processSplit()">Ayır</button>
                <div id="message"></div>
            `
        },
        'compress': {
            title: 'PDF Sıkıştır',
            body: `
                <div class="file-upload-area" id="uploadArea">
                    <div class="upload-icon">
                        <i class="fas fa-cloud-upload-alt"></i>
                    </div>
                    <h4>PDF dosyalarını sürükleyin veya seçin</h4>
                    <p>Sadece .pdf dosyaları desteklenir</p>
                    <input type="file" id="fileInput" accept=".pdf" onchange="handleFileSelect(event)">
                </div>
                <button class="btn" onclick="processCompress()">Sıkıştır</button>
                <div id="message"></div>
            `
        },
        'encrypt': {
            title: 'PDF\'ye Şifre Ekle',
            body: `
                <div class="file-upload-area" id="uploadArea">
                    <div class="upload-icon">
                        <i class="fas fa-cloud-upload-alt"></i>
                    </div>
                    <h4>PDF dosyalarını sürükleyin veya seçin</h4>
                    <p>Sadece .pdf dosyaları desteklenir</p>
                    <input type="file" id="fileInput" accept=".pdf" onchange="handleFileSelect(event)">
                </div>
                <div class="form-group">
                    <label>Şifre</label>
                    <input type="password" id="password" placeholder="Güçlü bir şifre girin">
                </div>
                <button class="btn" onclick="processEncrypt()">Şifrele</button>
                <div id="message"></div>
            `
        },
        'decrypt': {
            title: 'PDF Şifresini Kaldır',
            body: `
                <div class="file-upload-area" id="uploadArea">
                    <div class="upload-icon">
                        <i class="fas fa-cloud-upload-alt"></i>
                    </div>
                    <h4>PDF dosyalarını sürükleyin veya seçin</h4>
                    <p>Sadece .pdf dosyaları desteklenir</p>
                    <input type="file" id="fileInput" accept=".pdf" onchange="handleFileSelect(event)">
                </div>
                <div class="form-group">
                    <label>Mevcut Şifre</label>
                    <input type="password" id="password" placeholder="PDF'nin mevcut şifresi">
                </div>
                <button class="btn" onclick="processDecrypt()">Şifreyi Kaldır</button>
                <div id="message"></div>
            `
        },
        'rotate': {
            title: 'PDF Sayfalarını Döndür',
            body: `
                <div class="file-upload-area" id="uploadArea">
                    <div class="upload-icon">
                        <i class="fas fa-cloud-upload-alt"></i>
                    </div>
                    <h4>PDF dosyalarını sürükleyin veya seçin</h4>
                    <p>Sadece .pdf dosyaları desteklenir</p>
                    <input type="file" id="fileInput" accept=".pdf" onchange="handleFileSelect(event)">
                </div>
                <div class="form-group">
                    <label>Dönüş Açısı</label>
                    <select id="angle">
                        <option value="90">90° (Saat Yönünde)</option>
                        <option value="180">180°</option>
                        <option value="270">270° (Saat Yönü Tersine)</option>
                    </select>
                </div>
                <button class="btn" onclick="processRotate()">Döndür</button>
                <div id="message"></div>
            `
        },
        'delete': {
            title: 'PDF\'den Sayfa Sil',
            body: `
                <div class="file-upload-area" id="uploadArea">
                    <div class="upload-icon">
                        <i class="fas fa-cloud-upload-alt"></i>
                    </div>
                    <h4>PDF dosyalarını sürükleyin veya seçin</h4>
                    <p>Sadece .pdf dosyaları desteklenir</p>
                    <input type="file" id="fileInput" accept=".pdf" onchange="handleFileSelect(event)">
                </div>
                <div class="form-group">
                    <label>Silinecek Sayfalar (virgülle ayırın, örn: 1,3,5)</label>
                    <input type="text" id="pages" placeholder="Örn: 1,3,5">
                </div>
                <button class="btn" onclick="processDelete()">Sil</button>
                <div id="message"></div>
            `
        },
        'watermark': {
            title: 'PDF\'ye Filigran Ekle',
            body: `
                <div class="file-upload-area" id="uploadArea">
                    <div class="upload-icon">
                        <i class="fas fa-cloud-upload-alt"></i>
                    </div>
                    <h4>PDF dosyalarını sürükleyin veya seçin</h4>
                    <p>Sadece .pdf dosyaları desteklenir</p>
                    <input type="file" id="fileInput" accept=".pdf" onchange="handleFileSelect(event)">
                </div>
                <div class="form-group">
                    <label>Filigran Metni</label>
                    <input type="text" id="watermarkText" placeholder="Filigran metniniz">
                </div>
                <button class="btn" onclick="processWatermark()">Filigran Ekle</button>
                <div id="message"></div>
            `
        },
        'imageToPdf': {
            title: 'Resimleri PDF\'ye Dönüştür',
            body: `
                <div class="file-upload-area" id="uploadArea">
                    <div class="upload-icon">
                        <i class="fas fa-cloud-upload-alt"></i>
                    </div>
                    <h4>Resim dosyalarını sürükleyin veya seçin</h4>
                    <p>PNG, JPG, JPEG dosyaları desteklenir</p>
                    <input type="file" id="fileInput" accept="image/png,image/jpeg,image/jpg" multiple onchange="handleFileSelect(event)">
                </div>
                <button class="btn" onclick="processImageToPdf()">PDF\'ye Dönüştür</button>
                <div id="message"></div>
            `
        },
        'rotatePages': {
            title: 'Sayfaları Döndür',
            body: `
                <div class="file-upload-area" id="uploadArea">
                    <div class="upload-icon">
                        <i class="fas fa-cloud-upload-alt"></i>
                    </div>
                    <h4>PDF dosyalarını sürükleyin veya seçin</h4>
                    <p>Sadece .pdf dosyaları desteklenir</p>
                    <input type="file" id="fileInput" accept=".pdf" onchange="handleFileSelect(event)">
                </div>
                <div class="form-group">
                    <label>Döndürme Açısı</label>
                    <select id="rotation">
                        <option value="90">90° (Sağa)</option>
                        <option value="180">180° (Ters)</option>
                        <option value="270">270° (Sola)</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Sayfa Numaraları (boş bırakılırsa tüm sayfalar)</label>
                    <input type="text" id="pages" placeholder="Örn: 1,3,5 veya boş bırakın">
                </div>
                <button class="btn" onclick="processRotatePages()">Döndür</button>
                <div id="message"></div>
            `
        },
        'deletePages': {
            title: 'Sayfaları Sil',
            body: `
                <div class="file-upload-area" id="uploadArea">
                    <div class="upload-icon">
                        <i class="fas fa-cloud-upload-alt"></i>
                    </div>
                    <h4>PDF dosyalarını sürükleyin veya seçin</h4>
                    <p>Sadece .pdf dosyaları desteklenir</p>
                    <input type="file" id="fileInput" accept=".pdf" onchange="handleFileSelect(event)">
                </div>
                <div class="form-group">
                    <label>Silinecek Sayfa Numaraları (virgülle ayırın)</label>
                    <input type="text" id="pages" placeholder="Örn: 1,3,5">
                </div>
                <button class="btn" onclick="processDeletePages()">Sayfaları Sil</button>
                <div id="message"></div>
            `
        },
        'crop': {
            title: 'Sayfaları Kırp',
            body: `
                <div class="file-upload-area" id="uploadArea">
                    <div class="upload-icon">
                        <i class="fas fa-cloud-upload-alt"></i>
                    </div>
                    <h4>PDF dosyalarını sürükleyin veya seçin</h4>
                    <p>Sadece .pdf dosyaları desteklenir</p>
                    <input type="file" id="fileInput" accept=".pdf" onchange="handleFileSelect(event)">
                </div>
                <div class="form-group">
                    <label>Kırpma Marjini (piksel)</label>
                    <input type="number" id="margin" placeholder="50" value="50" min="0">
                </div>
                <button class="btn" onclick="processCrop()">Kırp</button>
                <div id="message"></div>
            `
        },
        'info': {
            title: 'PDF Bilgilerini Görüntüle',
            body: `
                <div class="file-upload-area" id="uploadArea">
                    <div class="upload-icon">
                        <i class="fas fa-cloud-upload-alt"></i>
                    </div>
                    <h4>PDF dosyalarını sürükleyin veya seçin</h4>
                    <p>Sadece .pdf dosyaları desteklenir</p>
                    <input type="file" id="fileInput" accept=".pdf" onchange="handleFileSelect(event)">
                </div>
                <button class="btn" onclick="processInfo()">Bilgileri Göster</button>
                <div id="message"></div>
            `
        },
        'editMetadata': {
            title: 'PDF Bilgisi Düzenle',
            body: `
                <div class="file-upload-area" id="uploadArea">
                    <div class="upload-icon">
                        <i class="fas fa-cloud-upload-alt"></i>
                    </div>
                    <h4>Düzenlenecek PDF dosyasını seçin</h4>
                    <p>Sadece .pdf dosyaları desteklenir</p>
                    <input type="file" id="fileInput" accept=".pdf" onchange="handleMetadataFileSelect(event)">
                </div>
                <div id="metadataForm" style="display: none;">
                    <div class="form-group">
                        <label for="metadataAuthor">
                            <i class="fas fa-user"></i> Yazar Adı
                        </label>
                        <input type="text" id="metadataAuthor" placeholder="Örn: Ahmet Yılmaz" class="form-input">
                    </div>
                    <div class="form-group">
                        <label for="metadataTitle">
                            <i class="fas fa-heading"></i> Belge Başlığı
                        </label>
                        <input type="text" id="metadataTitle" placeholder="Örn: Yıllık Rapor 2024" class="form-input">
                    </div>
                    <div class="form-group">
                        <label for="metadataSubject">
                            <i class="fas fa-book"></i> Konu
                        </label>
                        <input type="text" id="metadataSubject" placeholder="Örn: Mali Analiz" class="form-input">
                    </div>
                    <button class="btn" onclick="processEditMetadata()">
                        <i class="fas fa-save"></i> Kaydet ve İndir
                    </button>
                </div>
                <div id="message"></div>
            `
        },
        'aiChat': {
            title: 'AI Asistan - PDF Analizi',
            body: `
                <div class="ai-chat-container">
                    <!-- 1. Aşama: API Key Bağlantısı -->
                    <div class="ai-setup-section" id="aiApiSection">
                        <div class="form-group">
                            <label for="geminiApiKey">
                                <i class="fas fa-key"></i> Google Gemini API Key
                                <a href="https://makersuite.google.com/app/apikey" target="_blank" class="api-link">
                                    <i class="fas fa-external-link-alt"></i> API Key Al
                                </a>
                            </label>
                            <div class="password-input-container">
                                <input type="password" id="geminiApiKey" placeholder="AIza..." class="form-input" style="padding-right: 45px;">
                                <button type="button" class="toggle-password" onclick="toggleApiKeyVisibility()">
                                    <i class="fas fa-eye" id="toggleIcon"></i>
                                </button>
                            </div>
                        </div>
                        <button class="btn" onclick="connectAiApi()" style="width: 100%; margin-top: 10px;">
                            <i class="fas fa-plug"></i> Bağlan
                        </button>
                        <div id="apiMessage"></div>
                    </div>
                    
                    <!-- 2. Aşama: PDF Yükleme -->
                    <div class="ai-setup-section" id="aiPdfSection" style="display: none;">
                        <div class="success-message" style="display: block; margin-bottom: 15px;">
                            <i class="fas fa-check-circle"></i> API bağlantısı başarılı!
                        </div>
                        <div class="file-upload-area" id="aiUploadArea">
                            <div class="upload-icon">
                                <i class="fas fa-file-pdf"></i>
                            </div>
                            <h4>PDF Yükle</h4>
                            <p>PDF yükleyerek içeriği hakkında soru sorabilirsiniz</p>
                            <input type="file" id="aiFileInput" accept=".pdf" onchange="handleAiPdfUpload()">
                        </div>
                        <button class="btn" onclick="startAiChatWithoutPdf()" style="margin-top: 15px;">
                            <i class="fas fa-comments"></i> PDF Olmadan Devam Et
                        </button>
                        <div id="pdfMessage"></div>
                    </div>
                    
                    <!-- 3. Aşama: Sohbet Ekranı -->
                    <div class="ai-chat-section" id="aiChatSection" style="display: none;">
                        <div class="chat-header">
                            <div class="chat-info">
                                <i class="fas fa-robot"></i>
                                <span id="chatPdfName">AI Asistan</span>
                            </div>
                            <button class="btn-icon" onclick="resetAiChat()">
                                <i class="fas fa-redo"></i> Yeni Sohbet
                            </button>
                        </div>
                        
                        <div class="chat-messages" id="chatMessages">
                            <div class="ai-message">
                                <div class="message-avatar">
                                    <i class="fas fa-robot"></i>
                                </div>
                                <div class="message-content">
                                    <p>Merhaba! Size nasıl yardımcı olabilirim?</p>
                                    <p>PDF yüklediyseniçeriği hakkında sorular sorabilirsiniz. Örneğin:</p>
                                    <ul>
                                        <li>"Bu belgenin özeti nedir?"</li>
                                        <li>"Ana konular neler?"</li>
                                        <li>"X hakkında ne yazıyor?"</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        
                        <div class="chat-input-container">
                            <input type="text" id="chatInput" placeholder="Mesajınızı yazın..." class="chat-input">
                            <button class="btn-send" onclick="sendAiMessage()">
                                <i class="fas fa-paper-plane"></i>
                            </button>
                        </div>
                    </div>
                </div>
                <div id="message"></div>
            `
        }
    };
    
    if (operations[operation]) {
        modalTitle.textContent = operations[operation].title;
        modalBody.innerHTML = operations[operation].body;
        console.log('Modal content set successfully');
    } else {
        console.error('Operation not found:', operation);
        modalTitle.textContent = 'İşlem';
        modalBody.innerHTML = '<p>İşlem bulunamadı.</p>';
    }
    
    // Drag and drop'u aktive et (hızlandırıldı)
    setupDragAndDrop();
    
    // Modal'ı sürüklenebilir yap
    makeModalDraggable();
}

function handleFileSelect(event) {
    const files = event.target.files;
    const uploadArea = event.target.closest('.file-upload-area');
    if (files.length > 0) {
        displayFiles(files, uploadArea);
        
        // AI Chat için özel işlem
        if (currentOperation === 'aiChat' && files[0]) {
            uploadedPdfForAi = files[0];
            document.getElementById('aiChatContainer').style.display = 'block';
            showMessage('PDF yüklendi! Şimdi sorularınızı sorabilirsiniz.');
        }
    }
}

// handleFileSelect'i window'a ekle
window.handleFileSelect = handleFileSelect;

// openModal'ı hemen window'a ekle (HTML onclick için)
window.openModal = openModal;

// Modal sürükleme fonksiyonu
function makeModalDraggable() {
    const modal = document.getElementById('modal');
    const modalContent = modal.querySelector('.modal-content');
    const modalHeader = document.getElementById('modalHeader');
    
    if (!modalHeader) return;
    
    let isDragging = false;
    let currentX;
    let currentY;
    let initialX;
    let initialY;
    
    modalHeader.addEventListener('mousedown', dragStart);
    document.addEventListener('mousemove', drag);
    document.addEventListener('mouseup', dragEnd);
    
    function dragStart(e) {
        if (e.target.classList.contains('close')) return;
        
        initialX = e.clientX - (modalContent.offsetLeft || 0);
        initialY = e.clientY - (modalContent.offsetTop || 0);
        
        isDragging = true;
        modalHeader.style.cursor = 'grabbing';
    }
    
    function drag(e) {
        if (!isDragging) return;
        
        e.preventDefault();
        currentX = e.clientX - initialX;
        currentY = e.clientY - initialY;
        
        modalContent.style.margin = '0';
        modalContent.style.position = 'absolute';
        modalContent.style.left = currentX + 'px';
        modalContent.style.top = currentY + 'px';
    }
    
    function dragEnd() {
        isDragging = false;
        modalHeader.style.cursor = 'move';
    }
}

function closeModal() {
    const modal = document.getElementById('modal');
    const modalContent = modal.querySelector('.modal-content');
    modal.style.display = 'none';
    
    // Pozisyonu sıfırla
    modalContent.style.margin = '5% auto';
    modalContent.style.position = 'relative';
    modalContent.style.left = 'auto';
    modalContent.style.top = 'auto';
}

// closeModal'ı window'a ekle
window.closeModal = closeModal;

// Başarı modalı göster
function showSuccessModal(title, message, filename) {
    const modal = document.getElementById('successModal');
    const titleEl = document.getElementById('successTitle');
    const messageEl = document.getElementById('successMessage');
    const filenameEl = document.getElementById('downloadFilename');
    
    titleEl.textContent = title;
    messageEl.textContent = message;
    filenameEl.textContent = filename;
    
    modal.style.display = 'block';
    
    // 8 saniye sonra otomatik kapat
    setTimeout(() => {
        closeSuccessModal();
    }, 8000);
}

function closeSuccessModal() {
    document.getElementById('successModal').style.display = 'none';
}

function openDownloadsFolder() {
    // Kısayol tuşlarını göster
    const userAgent = navigator.userAgent.toLowerCase();
    const isMac = /mac|iphone|ipad|ipod/.test(userAgent);
    
    let message = '📁 İndirilen Dosyayı Bulma:\n\n';
    
    if (userAgent.includes('chrome') || userAgent.includes('chromium') || userAgent.includes('edge')) {
        message += isMac 
            ? '⌘ Cmd + Shift + J\n\nveya\n\nChrome menü → İndirilenler' 
            : '🔹 Ctrl + J\n\nveya\n\nTarayıcı menü → İndirilenler';
    } else if (userAgent.includes('firefox')) {
        message += isMac 
            ? '⌘ Cmd + Shift + Y\n\nveya\n\nAraçlar → İndirilenler' 
            : '🔹 Ctrl + Shift + Y\n\nveya\n\nAraçlar → İndirilenler';
    } else if (userAgent.includes('safari')) {
        message += '⌘ Cmd + Option + L\n\nveya\n\nGörüntüle → İndirilenler';
    } else {
        message += isMac 
            ? '⌘ Cmd + J veya tarayıcı menüsünden "İndirilenler"' 
            : '🔹 Ctrl + J veya tarayıcı menüsünden "İndirilenler"';
    }
    
    message += '\n\n💡 İpucu: İndirilenler sayfasında "Klasörde göster" butonuna tıklayarak dosyanın bulunduğu klasörü açabilirsiniz.';
    
    alert(message);
}

// Window'a ekle
window.closeSuccessModal = closeSuccessModal;
window.showSuccessModal = showSuccessModal;
window.openDownloadsFolder = openDownloadsFolder;

function showLoading() {
    document.getElementById('loading').style.display = 'flex';
}

function hideLoading() {
    document.getElementById('loading').style.display = 'none';
}

function showMessage(message, isError = false) {
    const messageDiv = document.getElementById('message');
    messageDiv.className = isError ? 'error-message' : 'success-message';
    messageDiv.textContent = message;
    messageDiv.style.display = 'block';
    
    setTimeout(() => {
        messageDiv.style.display = 'none';
    }, 5000);
}

async function processMerge() {
    const files = document.getElementById('fileInput').files;
    
    if (files.length < 2) {
        showMessage('Lütfen en az 2 PDF dosyası seçin', true);
        return;
    }
    
    const formData = new FormData();
    for (let file of files) {
        formData.append('files[]', file);
    }
    
    showLoading();
    
    try {
        const response = await fetch('/api/merge', {
            method: 'POST',
            body: formData
        });
        
        if (response.ok) {
            const blob = await response.blob();
            downloadFile(blob, 'birlestirilmis.pdf', 'PDF Birleştirildi!', 'PDF dosyalarınız başarıyla tek bir dosyada birleştirildi.');
        } else {
            const error = await response.json();
            showMessage(error.error || 'Bir hata oluştu', true);
        }
    } catch (error) {
        showMessage('Bağlantı hatası: ' + error.message, true);
    } finally {
        hideLoading();
    }
}

async function processSplit() {
    const file = document.getElementById('fileInput').files[0];
    const pages = document.getElementById('pages').value;
    
    if (!file) {
        showMessage('Lütfen bir PDF dosyası seçin', true);
        return;
    }
    
    const formData = new FormData();
    formData.append('file', file);
    formData.append('pages', pages);
    
    showLoading();
    
    try {
        const response = await fetch('/api/split', {
            method: 'POST',
            body: formData
        });
        
        if (response.ok) {
            const blob = await response.blob();
            downloadFile(blob, 'ayrilmis.pdf');
            showMessage('PDF başarıyla ayrıldı!');
        } else {
            const error = await response.json();
            showMessage(error.error || 'Bir hata oluştu', true);
        }
    } catch (error) {
        showMessage('Bağlantı hatası: ' + error.message, true);
    } finally {
        hideLoading();
    }
}

async function processCompress() {
    const file = document.getElementById('fileInput').files[0];
    
    if (!file) {
        showMessage('Lütfen bir PDF dosyası seçin', true);
        return;
    }
    
    const formData = new FormData();
    formData.append('file', file);
    
    showLoading();
    
    try {
        const response = await fetch('/api/compress', {
            method: 'POST',
            body: formData
        });
        
        if (response.ok) {
            const blob = await response.blob();
            downloadFile(blob, 'sikistirilmis.pdf');
            showMessage('PDF başarıyla sıkıştırıldı!');
        } else {
            const error = await response.json();
            showMessage(error.error || 'Bir hata oluştu', true);
        }
    } catch (error) {
        showMessage('Bağlantı hatası: ' + error.message, true);
    } finally {
        hideLoading();
    }
}

async function processEncrypt() {
    const file = document.getElementById('fileInput').files[0];
    const password = document.getElementById('password').value;
    
    if (!file) {
        showMessage('Lütfen bir PDF dosyası seçin', true);
        return;
    }
    
    if (!password) {
        showMessage('Lütfen bir şifre girin', true);
        return;
    }
    
    const formData = new FormData();
    formData.append('file', file);
    formData.append('password', password);
    
    showLoading();
    
    try {
        const response = await fetch('/api/encrypt', {
            method: 'POST',
            body: formData
        });
        
        if (response.ok) {
            const blob = await response.blob();
            downloadFile(blob, 'sifrelenmis.pdf');
            showMessage('PDF başarıyla şifrelendi!');
        } else {
            const error = await response.json();
            showMessage(error.error || 'Bir hata oluştu', true);
        }
    } catch (error) {
        showMessage('Bağlantı hatası: ' + error.message, true);
    } finally {
        hideLoading();
    }
}

async function processDecrypt() {
    const file = document.getElementById('fileInput').files[0];
    const password = document.getElementById('password').value;
    
    if (!file) {
        showMessage('Lütfen bir PDF dosyası seçin', true);
        return;
    }
    
    const formData = new FormData();
    formData.append('file', file);
    formData.append('password', password);
    
    showLoading();
    
    try {
        const response = await fetch('/api/decrypt', {
            method: 'POST',
            body: formData
        });
        
        if (response.ok) {
            const blob = await response.blob();
            downloadFile(blob, 'sifresiz.pdf');
            showMessage('PDF şifresi başarıyla kaldırıldı!');
        } else {
            const error = await response.json();
            showMessage(error.error || 'Bir hata oluştu', true);
        }
    } catch (error) {
        showMessage('Bağlantı hatası: ' + error.message, true);
    } finally {
        hideLoading();
    }
}

async function processRotate() {
    const file = document.getElementById('fileInput').files[0];
    const angle = document.getElementById('angle').value;
    
    if (!file) {
        showMessage('Lütfen bir PDF dosyası seçin', true);
        return;
    }
    
    const formData = new FormData();
    formData.append('file', file);
    formData.append('angle', angle);
    
    showLoading();
    
    try {
        const response = await fetch('/api/rotate', {
            method: 'POST',
            body: formData
        });
        
        if (response.ok) {
            const blob = await response.blob();
            downloadFile(blob, 'dondurulmus.pdf');
            showMessage('PDF sayfaları başarıyla döndürüldü!');
        } else {
            const error = await response.json();
            showMessage(error.error || 'Bir hata oluştu', true);
        }
    } catch (error) {
        showMessage('Bağlantı hatası: ' + error.message, true);
    } finally {
        hideLoading();
    }
}

async function processDelete() {
    const file = document.getElementById('fileInput').files[0];
    const pages = document.getElementById('pages').value;
    
    if (!file) {
        showMessage('Lütfen bir PDF dosyası seçin', true);
        return;
    }
    
    if (!pages) {
        showMessage('Lütfen silinecek sayfaları belirtin', true);
        return;
    }
    
    const formData = new FormData();
    formData.append('file', file);
    formData.append('pages', pages);
    
    showLoading();
    
    try {
        const response = await fetch('/api/delete-pages', {
            method: 'POST',
            body: formData
        });
        
        if (response.ok) {
            const blob = await response.blob();
            downloadFile(blob, 'duzenlenmis.pdf');
            showMessage('Sayfalar başarıyla silindi!');
        } else {
            const error = await response.json();
            showMessage(error.error || 'Bir hata oluştu', true);
        }
    } catch (error) {
        showMessage('Bağlantı hatası: ' + error.message, true);
    } finally {
        hideLoading();
    }
}

async function processWatermark() {
    const file = document.getElementById('fileInput').files[0];
    const text = document.getElementById('watermarkText').value;
    
    if (!file) {
        showMessage('Lütfen bir PDF dosyası seçin', true);
        return;
    }
    
    if (!text) {
        showMessage('Lütfen filigran metni girin', true);
        return;
    }
    
    const formData = new FormData();
    formData.append('file', file);
    formData.append('text', text);
    
    showLoading();
    
    try {
        const response = await fetch('/api/add-watermark', {
            method: 'POST',
            body: formData
        });
        
        if (response.ok) {
            const blob = await response.blob();
            downloadFile(blob, 'filigranli.pdf');
            showMessage('Filigran başarıyla eklendi!');
        } else {
            const error = await response.json();
            showMessage(error.error || 'Bir hata oluştu', true);
        }
    } catch (error) {
        showMessage('Bağlantı hatası: ' + error.message, true);
    } finally {
        hideLoading();
    }
}

async function processImageToPdf() {
    const files = document.getElementById('fileInput').files;
    
    if (files.length === 0) {
        showMessage('Lütfen en az bir resim dosyası seçin', true);
        return;
    }
    
    const formData = new FormData();
    for (let file of files) {
        formData.append('files[]', file);
    }
    
    showLoading();
    
    try {
        const response = await fetch('/api/image-to-pdf', {
            method: 'POST',
            body: formData
        });
        
        if (response.ok) {
            const blob = await response.blob();
            downloadFile(blob, 'resimden.pdf');
            showMessage('Resimler başarıyla PDF\'ye dönüştürüldü!');
        } else {
            const error = await response.json();
            showMessage(error.error || 'Bir hata oluştu', true);
        }
    } catch (error) {
        showMessage('Bağlantı hatası: ' + error.message, true);
    } finally {
        hideLoading();
    }
}

async function processInfo() {
    const file = document.getElementById('fileInput').files[0];
    
    if (!file) {
        showMessage('Lütfen bir PDF dosyası seçin', true);
        return;
    }
    
    const formData = new FormData();
    formData.append('file', file);
    
    showLoading();
    
    try {
        const response = await fetch('/api/get-info', {
            method: 'POST',
            body: formData
        });
        
        if (response.ok) {
            const info = await response.json();
            const messageDiv = document.getElementById('message');
            messageDiv.className = 'result-box';
            messageDiv.innerHTML = `
                <h4>PDF Bilgileri:</h4>
                <p><strong>Sayfa Sayısı:</strong> ${info.sayfa_sayisi}</p>
                <p><strong>Şifrelenmiş:</strong> ${info.sifrelenmis ? 'Evet' : 'Hayır'}</p>
                ${info.metadata.baslik ? `<p><strong>Başlık:</strong> ${info.metadata.baslik}</p>` : ''}
                ${info.metadata.yazar ? `<p><strong>Yazar:</strong> ${info.metadata.yazar}</p>` : ''}
                ${info.metadata.konu ? `<p><strong>Konu:</strong> ${info.metadata.konu}</p>` : ''}
            `;
            messageDiv.style.display = 'block';
        } else {
            const error = await response.json();
            showMessage(error.error || 'Bir hata oluştu', true);
        }
    } catch (error) {
        showMessage('Bağlantı hatası: ' + error.message, true);
    } finally {
        hideLoading();
    }
}

function handleMetadataFileSelect(event) {
    const file = event.target.files[0];
    if (file) {
        // Dosya seçilince formu göster
        document.getElementById('metadataForm').style.display = 'block';
        showMessage('Dosya seçildi: ' + file.name, false);
        
        // Mevcut metadata'yı yükle
        loadCurrentMetadata(file);
    }
}

// AI Chat Değişkenleri
let aiApiKey = '';
let pdfText = '';
let pdfFileName = '';

async function connectAiApi() {
    const apiKey = document.getElementById('geminiApiKey').value.trim();
    const messageDiv = document.getElementById('apiMessage');
    
    if (!apiKey) {
        messageDiv.className = 'error-message';
        messageDiv.innerHTML = '<i class="fas fa-exclamation-circle"></i> Lütfen API Key girin';
        messageDiv.style.display = 'block';
        return;
    }
    
    if (!apiKey.startsWith('AIza')) {
        messageDiv.className = 'error-message';
        messageDiv.innerHTML = '<i class="fas fa-exclamation-circle"></i> Geçersiz API Key formatı (AIza ile başlamalı)';
        messageDiv.style.display = 'block';
        return;
    }
    
    // API Key'i test et
    showLoading();
    messageDiv.style.display = 'none';
    
    try {
        const formData = new FormData();
        formData.append('api_key', apiKey);
        
        const response = await fetch('/api/test-api-key', {
            method: 'POST',
            body: formData
        });
        
        const data = await response.json();
        
        if (data.valid) {
            aiApiKey = apiKey;
            
            // API bağlantısı başarılı, PDF yükleme bölümünü göster
            document.getElementById('aiApiSection').style.display = 'none';
            document.getElementById('aiPdfSection').style.display = 'block';
        } else {
            messageDiv.className = 'error-message';
            messageDiv.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${data.error || 'API Key geçersiz'}`;
            messageDiv.style.display = 'block';
        }
    } catch (error) {
        messageDiv.className = 'error-message';
        messageDiv.innerHTML = `<i class="fas fa-exclamation-circle"></i> Bağlantı hatası: ${error.message}`;
        messageDiv.style.display = 'block';
    } finally {
        hideLoading();
    }
}

async function handleAiPdfUpload() {
    const fileInput = document.getElementById('aiFileInput');
    const messageDiv = document.getElementById('pdfMessage');
    
    if (fileInput.files.length === 0) return;
    
    const file = fileInput.files[0];
    pdfFileName = file.name;
    
    showLoading();
    messageDiv.style.display = 'none';
    
    try {
        const formData = new FormData();
        formData.append('file', file);
        
        const response = await fetch('/api/extract-text', {
            method: 'POST',
            body: formData
        });
        
        if (response.ok) {
            const data = await response.json();
            pdfText = data.text;
            
            messageDiv.className = 'success-message';
            messageDiv.innerHTML = `<i class="fas fa-check-circle"></i> ${pdfFileName} yüklendi (${data.page_count} sayfa)`;
            messageDiv.style.display = 'block';
            
            // Otomatik olarak sohbete başla
            setTimeout(() => {
                startAiChatWithPdf();
            }, 1000);
        } else {
            const error = await response.json();
            messageDiv.className = 'error-message';
            messageDiv.innerHTML = `<i class="fas fa-exclamation-circle"></i> Hata: ${error.error}`;
            messageDiv.style.display = 'block';
        }
    } catch (error) {
        messageDiv.className = 'error-message';
        messageDiv.innerHTML = `<i class="fas fa-exclamation-circle"></i> PDF yükleme hatası: ${error.message}`;
        messageDiv.style.display = 'block';
    } finally {
        hideLoading();
    }
}

function startAiChatWithPdf() {
    document.getElementById('aiPdfSection').style.display = 'none';
    document.getElementById('aiChatSection').style.display = 'block';
    
    // PDF bilgisini güncelle
    document.getElementById('chatPdfName').innerHTML = `
        <i class="fas fa-file-pdf"></i> ${pdfFileName} 
        <span style="color: #10b981; font-size: 12px;">(yüklendi)</span>
    `;
    
    // Enter tuşu ile mesaj gönderme
    const chatInput = document.getElementById('chatInput');
    chatInput.removeEventListener('keypress', handleChatEnter);
    chatInput.addEventListener('keypress', handleChatEnter);
    chatInput.focus();
}

function startAiChatWithoutPdf() {
    pdfText = '';
    pdfFileName = '';
    
    document.getElementById('aiPdfSection').style.display = 'none';
    document.getElementById('aiChatSection').style.display = 'block';
    
    // Enter tuşu ile mesaj gönderme
    const chatInput = document.getElementById('chatInput');
    chatInput.removeEventListener('keypress', handleChatEnter);
    chatInput.addEventListener('keypress', handleChatEnter);
    chatInput.focus();
}

function handleChatEnter(e) {
    if (e.key === 'Enter') {
        sendAiMessage();
    }
}

async function startAiChat() {
    const apiKey = document.getElementById('geminiApiKey').value.trim();
    const fileInput = document.getElementById('aiFileInput');
    
    if (!apiKey) {
        showMessage('Lütfen Gemini API Key girin', true);
        return;
    }
    
    aiApiKey = apiKey;
    showLoading();
    
    // PDF yüklenmişse metni çıkar
    if (fileInput.files.length > 0) {
        const file = fileInput.files[0];
        pdfFileName = file.name;
        
        try {
            const formData = new FormData();
            formData.append('file', file);
            
            const response = await fetch('/api/extract-text', {
                method: 'POST',
                body: formData
            });
            
            if (response.ok) {
                const data = await response.json();
                pdfText = data.text;
                document.getElementById('chatPdfName').innerHTML = `
                    <i class="fas fa-file-pdf"></i> ${pdfFileName} 
                    <span style="color: #10b981; font-size: 12px;">(${data.page_count} sayfa yüklendi)</span>
                `;
            } else {
                showMessage('PDF metni çıkarılamadı', true);
                hideLoading();
                return;
            }
        } catch (error) {
            showMessage('PDF yükleme hatası: ' + error.message, true);
            hideLoading();
            return;
        }
    }
    
    // Chat ekranını göster
    document.getElementById('aiSetupSection').style.display = 'none';
    document.getElementById('aiChatSection').style.display = 'block';
    hideLoading();
    
    // Enter tuşu ile mesaj gönderme
    document.getElementById('chatInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendAiMessage();
        }
    });
}

function resetAiChat() {
    aiApiKey = '';
    pdfText = '';
    pdfFileName = '';
    document.getElementById('geminiApiKey').value = '';
    document.getElementById('aiFileInput').value = '';
    document.getElementById('chatMessages').innerHTML = `
        <div class="ai-message">
            <div class="message-avatar">
                <i class="fas fa-robot"></i>
            </div>
            <div class="message-content">
                <p>Merhaba! Size nasıl yardımcı olabilirim?</p>
                <p>PDF yüklediyseniz içeriği hakkında sorular sorabilirsiniz. Örneğin:</p>
                <ul>
                    <li>"Bu belgenin özeti nedir?"</li>
                    <li>"Ana konular neler?"</li>
                    <li>"X hakkında ne yazıyor?"</li>
                </ul>
            </div>
        </div>
    `;
    document.getElementById('aiApiSection').style.display = 'block';
    document.getElementById('aiPdfSection').style.display = 'none';
    document.getElementById('aiChatSection').style.display = 'none';
    document.getElementById('apiMessage').style.display = 'none';
    document.getElementById('pdfMessage').style.display = 'none';
}

async function sendAiMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    
    if (!message) return;
    
    // Kullanıcı mesajını ekle
    addChatMessage(message, 'user');
    input.value = '';
    
    // Typing göstergesi
    const typingId = addTypingIndicator();
    
    try {
        const formData = new FormData();
        formData.append('api_key', aiApiKey);
        formData.append('message', message);
        if (pdfText) {
            formData.append('pdf_text', pdfText);
        }
        
        const response = await fetch('/api/ai-chat', {
            method: 'POST',
            body: formData
        });
        
        removeTypingIndicator(typingId);
        
        if (response.ok) {
            const data = await response.json();
            addChatMessage(data.response, 'ai');
        } else {
            const error = await response.json();
            addChatMessage('Hata: ' + (error.error || 'Bilinmeyen hata'), 'ai');
        }
    } catch (error) {
        removeTypingIndicator(typingId);
        addChatMessage('Bağlantı hatası: ' + error.message, 'ai');
    }
}

function addChatMessage(text, sender) {
    const messagesContainer = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = sender === 'user' ? 'user-message' : 'ai-message';
    
    if (sender === 'user') {
        messageDiv.innerHTML = `
            <div class="message-content">
                <p>${escapeHtml(text)}</p>
            </div>
            <div class="message-avatar">
                <i class="fas fa-user"></i>
            </div>
        `;
    } else {
        messageDiv.innerHTML = `
            <div class="message-avatar">
                <i class="fas fa-robot"></i>
            </div>
            <div class="message-content">
                ${formatAiResponse(text)}
            </div>
        `;
    }
    
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function addTypingIndicator() {
    const messagesContainer = document.getElementById('chatMessages');
    const typingDiv = document.createElement('div');
    const typingId = 'typing-' + Date.now();
    typingDiv.id = typingId;
    typingDiv.className = 'ai-message typing-indicator';
    typingDiv.innerHTML = `
        <div class="message-avatar">
            <i class="fas fa-robot"></i>
        </div>
        <div class="message-content">
            <div class="typing-dots">
                <span></span><span></span><span></span>
            </div>
        </div>
    `;
    messagesContainer.appendChild(typingDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    return typingId;
}

function removeTypingIndicator(typingId) {
    const typingDiv = document.getElementById(typingId);
    if (typingDiv) {
        typingDiv.remove();
    }
}

function formatAiResponse(text) {
    // Markdown benzeri formatlamayı destekle
    let formatted = escapeHtml(text);
    
    // Satır başlarını <p> ile ayır
    formatted = formatted.split('\n\n').map(para => `<p>${para.replace(/\n/g, '<br>')}</p>`).join('');
    
    // Bold **text**
    formatted = formatted.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    
    // Liste öğeleri
    formatted = formatted.replace(/^- (.+)$/gm, '<li>$1</li>');
    formatted = formatted.replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>');
    
    return formatted;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function toggleApiKeyVisibility() {
    const input = document.getElementById('geminiApiKey');
    const icon = document.getElementById('toggleIcon');
    
    if (input.type === 'password') {
        input.type = 'text';
        icon.className = 'fas fa-eye-slash';
    } else {
        input.type = 'password';
        icon.className = 'fas fa-eye';
    }
}

async function loadCurrentMetadata(file) {
    const formData = new FormData();
    formData.append('file', file);
    
    try {
        const response = await fetch('/api/get-info', {
            method: 'POST',
            body: formData
        });
        
        if (response.ok) {
            const info = await response.json();
            // Mevcut değerleri form alanlarına yükle
            if (info.metadata.yazar && info.metadata.yazar !== 'Bilinmiyor') {
                document.getElementById('metadataAuthor').value = info.metadata.yazar;
            }
            if (info.metadata.baslik && info.metadata.baslik !== 'Bilinmiyor') {
                document.getElementById('metadataTitle').value = info.metadata.baslik;
            }
            if (info.metadata.konu && info.metadata.konu !== 'Bilinmiyor') {
                document.getElementById('metadataSubject').value = info.metadata.konu;
            }
        }
    } catch (error) {
        console.error('Metadata yüklenemedi:', error);
    }
}

async function processEditMetadata() {
    const file = document.getElementById('fileInput').files[0];
    const author = document.getElementById('metadataAuthor').value.trim();
    const title = document.getElementById('metadataTitle').value.trim();
    const subject = document.getElementById('metadataSubject').value.trim();
    
    if (!file) {
        showMessage('Lütfen bir PDF dosyası seçin', true);
        return;
    }
    
    if (!author && !title && !subject) {
        showMessage('En az bir alan doldurulmalıdır', true);
        return;
    }
    
    const formData = new FormData();
    formData.append('file', file);
    if (author) formData.append('author', author);
    if (title) formData.append('title', title);
    if (subject) formData.append('subject', subject);
    
    showLoading();
    
    try {
        const response = await fetch('/api/edit-metadata', {
            method: 'POST',
            body: formData
        });
        
        if (response.ok) {
            const blob = await response.blob();
            const filename = response.headers.get('content-disposition')
                ?.split('filename=')[1]?.replace(/"/g, '') || 'duzenlenmis.pdf';
            
            downloadFile(blob, filename, 
                'Bilgiler Güncellendi!', 
                'PDF metadata bilgileri başarıyla güncellendi.');
            
            // Formu sıfırla
            document.getElementById('fileInput').value = '';
            document.getElementById('metadataForm').style.display = 'none';
            document.getElementById('metadataAuthor').value = '';
            document.getElementById('metadataTitle').value = '';
            document.getElementById('metadataSubject').value = '';
        } else {
            const error = await response.json();
            showMessage(error.error || 'Bir hata oluştu', true);
        }
    } catch (error) {
        showMessage('Bağlantı hatası: ' + error.message, true);
    } finally {
        hideLoading();
    }
}

function downloadFile(blob, filename, successTitle = 'İşlem Başarılı!', successMessage = 'Dosyanız başarıyla işlendi ve indirildi.') {
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
    
    // Başarı modalını göster
    hideLoading();
    closeModal();
    showSuccessModal(successTitle, successMessage, filename);
}

// Modal dışına tıklayınca kapat
window.onclick = function(event) {
    const modal = document.getElementById('modal');
    if (event.target == modal) {
        closeModal();
    }
}

// Drag and drop fonksiyonları (optimize edilmiş)
function setupDragAndDrop() {
    const uploadAreas = document.querySelectorAll('.file-upload-area');
    
    uploadAreas.forEach(area => {
        // Önceki listener'ları temizle
        const newArea = area.cloneNode(true);
        area.parentNode.replaceChild(newArea, area);
        
        ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
            newArea.addEventListener(eventName, preventDefaults, false);
        });
        
        ['dragenter', 'dragover'].forEach(eventName => {
            newArea.addEventListener(eventName, () => {
                newArea.classList.add('dragover');
            }, { passive: true });
        });
        
        ['dragleave', 'drop'].forEach(eventName => {
            newArea.addEventListener(eventName, () => {
                newArea.classList.remove('dragover');
            }, { passive: true });
        });
        
        newArea.addEventListener('drop', handleDrop);
        
        newArea.addEventListener('click', () => {
            const input = newArea.querySelector('input[type="file"]');
            if (input) input.click();
        });
    });
}

function preventDefaults(e) {
    e.preventDefault();
    e.stopPropagation();
}

function handleDrop(e) {
    const dt = e.dataTransfer;
    const files = dt.files;
    const input = e.currentTarget.querySelector('input[type="file"]');
    
    if (input) {
        input.files = files;
        displayFiles(files, e.currentTarget);
    }
}

function displayFiles(files, area) {
    let fileListDiv = area.querySelector('.file-list');
    if (!fileListDiv) {
        fileListDiv = document.createElement('div');
        fileListDiv.className = 'file-list';
        area.appendChild(fileListDiv);
    }
    
    // Performans için DocumentFragment kullan
    const fragment = document.createDocumentFragment();
    
    Array.from(files).forEach(file => {
        const fileItem = document.createElement('div');
        fileItem.className = 'file-item';
        fileItem.innerHTML = `
            <span class="file-name"><i class="fas fa-file-pdf" style="color: #d32f2f; margin-right: 8px;"></i>${file.name}</span>
            <span class="file-size" style="color: #999; font-size: 0.85em; margin-right: 10px;">${formatFileSize(file.size)}</span>
        `;
        fragment.appendChild(fileItem);
    });
    
    fileListDiv.innerHTML = '';
    fileListDiv.appendChild(fragment);
}

function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}

// Yeni işlem fonksiyonları
async function processComment() {
    const file = document.getElementById('fileInput').files[0];
    const comment = document.getElementById('comment').value;
    const page = document.getElementById('page').value;
    
    if (!file) {
        showMessage('Lütfen bir PDF dosyası seçin', true);
        return;
    }
    
    if (!comment) {
        showMessage('Lütfen bir açıklama girin', true);
        return;
    }
    
    const formData = new FormData();
    formData.append('file', file);
    formData.append('comment', comment);
    formData.append('page', page);
    
    showLoading();
    
    try {
        const response = await fetch('/api/add-comment', {
            method: 'POST',
            body: formData
        });
        
        if (response.ok) {
            const blob = await response.blob();
            downloadFile(blob, 'aciklamali.pdf');
            showMessage('Açıklama başarıyla eklendi!');
        } else {
            const error = await response.json();
            showMessage(error.error || 'Bir hata oluştu', true);
        }
    } catch (error) {
        showMessage('Bağlantı hatası: ' + error.message, true);
    } finally {
        hideLoading();
    }
}

let uploadedPdfForAi = null;

async function processAiChat() {
    const question = document.getElementById('aiQuestion').value.trim();
    
    if (!uploadedPdfForAi) {
        showMessage('Lütfen önce bir PDF dosyası yükleyin', true);
        return;
    }
    
    if (!question) {
        showMessage('Lütfen bir soru girin', true);
        return;
    }
    
    const chatMessages = document.getElementById('chatMessages');
    
    // Kullanıcı mesajını ekle
    const userMsg = document.createElement('div');
    userMsg.className = 'chat-message user-message';
    userMsg.innerHTML = `<strong>Siz:</strong> ${question}`;
    chatMessages.appendChild(userMsg);
    
    // Soruyu temizle
    document.getElementById('aiQuestion').value = '';
    
    showLoading();
    
    try {
        const formData = new FormData();
        formData.append('file', uploadedPdfForAi);
        formData.append('question', question);
        
        const response = await fetch('/api/ai-chat', {
            method: 'POST',
            body: formData
        });
        
        const data = await response.json();
        
        if (response.ok) {
            const aiMsg = document.createElement('div');
            aiMsg.className = 'chat-message ai-message';
            aiMsg.innerHTML = `<strong>🤖 AI:</strong> ${data.answer}`;
            chatMessages.appendChild(aiMsg);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        } else {
            showMessage(data.error || 'Bir hata oluştu', true);
        }
    } catch (error) {
        showMessage('Bağlantı hatası: ' + error.message, true);
    } finally {
        hideLoading();
    }
}

async function processEditText() {
    const file = document.getElementById('fileInput').files[0];
    const text = document.getElementById('text').value;
    const page = document.getElementById('page').value;
    const x = document.getElementById('x').value;
    const y = document.getElementById('y').value;
    const fontSize = document.getElementById('fontSize').value;
    
    if (!file) {
        showMessage('Lütfen bir PDF dosyası seçin', true);
        return;
    }
    
    if (!text) {
        showMessage('Lütfen metin girin', true);
        return;
    }
    
    const formData = new FormData();
    formData.append('file', file);
    formData.append('text', text);
    formData.append('page', page);
    formData.append('x', x);
    formData.append('y', y);
    formData.append('font_size', fontSize);
    
    showLoading();
    
    try {
        const response = await fetch('/api/add-text', {
            method: 'POST',
            body: formData
        });
        
        if (response.ok) {
            const blob = await response.blob();
            downloadFile(blob, 'metinli.pdf');
            showMessage('Metin başarıyla eklendi!');
        } else {
            const error = await response.json();
            showMessage(error.error || 'Bir hata oluştu', true);
        }
    } catch (error) {
        showMessage('Bağlantı hatası: ' + error.message, true);
    } finally {
        hideLoading();
    }
}

async function processSign() {
    const file = document.getElementById('fileInput').files[0];
    const signature = document.getElementById('signature').value;
    const page = document.getElementById('page').value;
    
    if (!file) {
        showMessage('Lütfen bir PDF dosyası seçin', true);
        return;
    }
    
    if (!signature) {
        showMessage('Lütfen imza metni girin', true);
        return;
    }
    
    const formData = new FormData();
    formData.append('file', file);
    formData.append('signature', signature);
    formData.append('page', page);
    
    showLoading();
    
    try {
        const response = await fetch('/api/add-signature', {
            method: 'POST',
            body: formData
        });
        
        if (response.ok) {
            const blob = await response.blob();
            downloadFile(blob, 'imzali.pdf');
            showMessage('İmza başarıyla eklendi!');
        } else {
            const error = await response.json();
            showMessage(error.error || 'Bir hata oluştu', true);
        }
    } catch (error) {
        showMessage('Bağlantı hatası: ' + error.message, true);
    } finally {
        hideLoading();
    }
}

async function processCrop() {
    const file = document.getElementById('fileInput').files[0];
    const margin = document.getElementById('margin').value;
    
    if (!file) {
        showMessage('Lütfen bir PDF dosyası seçin', true);
        return;
    }
    
    const formData = new FormData();
    formData.append('file', file);
    formData.append('margin', margin);
    
    showLoading();
    
    try {
        const response = await fetch('/api/crop-pages', {
            method: 'POST',
            body: formData
        });
        
        if (response.ok) {
            const blob = await response.blob();
            downloadFile(blob, 'kirpilmis.pdf');
            showMessage('Sayfalar başarıyla kırpıldı!');
        } else {
            const error = await response.json();
            showMessage(error.error || 'Bir hata oluştu', true);
        }
    } catch (error) {
        showMessage('Bağlantı hatası: ' + error.message, true);
    } finally {
        hideLoading();
    }
}

async function processRotatePages() {
    const file = document.getElementById('fileInput').files[0];
    const rotation = document.getElementById('rotation').value;
    const pages = document.getElementById('pages').value;
    
    if (!file) {
        showMessage('Lütfen bir PDF dosyası seçin', true);
        return;
    }
    
    const formData = new FormData();
    formData.append('file', file);
    formData.append('rotation', rotation);
    if (pages) {
        formData.append('pages', pages);
    }
    
    showLoading();
    
    try {
        const response = await fetch('/api/rotate-pages', {
            method: 'POST',
            body: formData
        });
        
        if (response.ok) {
            const blob = await response.blob();
            downloadFile(blob, 'dondurulmus.pdf');
            showMessage('Sayfalar başarıyla döndürüldü!');
        } else {
            const error = await response.json();
            showMessage(error.error || 'Bir hata oluştu', true);
        }
    } catch (error) {
        showMessage('Bağlantı hatası: ' + error.message, true);
    } finally {
        hideLoading();
    }
}

async function processDeletePages() {
    const file = document.getElementById('fileInput').files[0];
    const pages = document.getElementById('pages').value;
    
    if (!file) {
        showMessage('Lütfen bir PDF dosyası seçin', true);
        return;
    }
    
    if (!pages) {
        showMessage('Lütfen silinecek sayfa numaralarını girin (örn: 1,3,5)', true);
        return;
    }
    
    const formData = new FormData();
    formData.append('file', file);
    formData.append('pages', pages);
    
    showLoading();
    
    try {
        const response = await fetch('/api/delete-pages', {
            method: 'POST',
            body: formData
        });
        
        if (response.ok) {
            const blob = await response.blob();
            downloadFile(blob, 'duzenlenmis.pdf');
            showMessage('Sayfalar başarıyla silindi!');
        } else {
            const error = await response.json();
            showMessage(error.error || 'Bir hata oluştu', true);
        }
    } catch (error) {
        showMessage('Bağlantı hatası: ' + error.message, true);
    } finally {
        hideLoading();
    }
}

// Tüm process fonksiyonlarını window'a ekle
window.processComment = processComment;
window.processSign = processSign;
window.processMerge = processMerge;
window.processCompress = processCompress;
window.processSplit = processSplit;
window.processRotate = processRotate;
window.processDelete = processDelete;
window.processEncrypt = processEncrypt;
window.processDecrypt = processDecrypt;
window.processWatermark = processWatermark;
window.processRotatePages = processRotatePages;
window.processDeletePages = processDeletePages;
window.processCrop = processCrop;
window.processInfo = processInfo;
window.processImageToPdf = processImageToPdf;
window.processEditText = processEditText;
window.handleMetadataFileSelect = handleMetadataFileSelect;
window.processEditMetadata = processEditMetadata;
window.connectAiApi = connectAiApi;
window.handleAiPdfUpload = handleAiPdfUpload;
window.startAiChatWithoutPdf = startAiChatWithoutPdf;
window.startAiChat = startAiChat;
window.sendAiMessage = sendAiMessage;
window.resetAiChat = resetAiChat;
window.toggleApiKeyVisibility = toggleApiKeyVisibility;
window.toggleTheme = toggleTheme;
window.changeLanguage = changeLanguage;
window.handlePdfForEditing = handlePdfForEditing;

console.log('All process functions registered to window');

// PDF Viewer için yeni fonksiyonlar
let pdfDoc = null;
let pageNum = 1;
let pageRendering = false;
let pageNumPending = null;
let scale = 1.5;
let textElements = [];
let currentFile = null;
let addingText = false;

// PDF.js worker kontrolü
if (typeof pdfjsLib !== 'undefined') {
    pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
}

// PDF dosyası seçildiğinde görüntüleyiciyi aç
async function handlePdfForEditing(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    currentFile = file;
    closeModal();
    
    const reader = new FileReader();
    reader.onload = async function(e) {
        const typedarray = new Uint8Array(e.target.result);
        
        try {
            pdfDoc = await pdfjsLib.getDocument(typedarray).promise;
            document.getElementById('totalPages').textContent = pdfDoc.numPages;
            
            // Viewer'ı göster
            document.getElementById('pdfViewer').style.display = 'block';
            
            // İlk sayfayı render et
            renderPage(pageNum);
        } catch (error) {
            alert('PDF yüklenirken hata: ' + error.message);
        }
    };
    reader.readAsArrayBuffer(file);
}

// PDF sayfasını render et
function renderPage(num) {
    pageRendering = true;
    
    pdfDoc.getPage(num).then(function(page) {
        const canvas = document.getElementById('pdfCanvas');
        const ctx = canvas.getContext('2d');
        const viewport = page.getViewport({scale: scale});
        
        canvas.height = viewport.height;
        canvas.width = viewport.width;
        
        // Text overlay boyutunu ayarla
        const textOverlay = document.getElementById('textOverlay');
        textOverlay.style.width = canvas.width + 'px';
        textOverlay.style.height = canvas.height + 'px';
        
        const renderContext = {
            canvasContext: ctx,
            viewport: viewport
        };
        
        const renderTask = page.render(renderContext);
        
        renderTask.promise.then(function() {
            pageRendering = false;
            if (pageNumPending !== null) {
                renderPage(pageNumPending);
                pageNumPending = null;
            }
        });
    });
    
    document.getElementById('currentPage').textContent = num;
}

// Sayfa değiştirme fonksiyonları
function queueRenderPage(num) {
    if (pageRendering) {
        pageNumPending = num;
    } else {
        renderPage(num);
    }
}

function onPrevPage() {
    if (pageNum <= 1) {
        return;
    }
    pageNum--;
    queueRenderPage(pageNum);
}

function onNextPage() {
    if (pageNum >= pdfDoc.numPages) {
        return;
    }
    pageNum++;
    queueRenderPage(pageNum);
}

// Metin ekleme modu
function toggleAddText() {
    addingText = !addingText;
    const btn = document.getElementById('addTextBtn');
    const controls = document.getElementById('textFormatControls');
    
    if (addingText) {
        btn.classList.add('active');
        controls.classList.add('active');
        document.getElementById('pdfCanvas').style.cursor = 'crosshair';
    } else {
        btn.classList.remove('active');
        controls.classList.remove('active');
        document.getElementById('pdfCanvas').style.cursor = 'default';
    }
}

// Canvas'a çift tıklandığında metin ekle (buton yerine direkt çift tıklama)
document.addEventListener('DOMContentLoaded', function() {
    const pdfCanvas = document.getElementById('pdfCanvas');
    
    if (pdfCanvas) {
        // Çift tıklama ile metin ekle
        pdfCanvas.addEventListener('dblclick', function(e) {
            const rect = pdfCanvas.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            addTextElement(x, y);
            e.preventDefault();
        });
        
        // Cursor'ı text yaparak kullanıcıya çift tıklayabileceğini göster
        pdfCanvas.style.cursor = 'text';
    }
    
    // Viewer kontrolleri
    const prevBtn = document.getElementById('prevPage');
    const nextBtn = document.getElementById('nextPage');
    const addTextBtn = document.getElementById('addTextBtn');
    const closeBtn = document.getElementById('closePdfViewer');
    const saveBtn = document.getElementById('savePdfBtn');
    
    if (prevBtn) prevBtn.addEventListener('click', onPrevPage);
    if (nextBtn) nextBtn.addEventListener('click', onNextPage);
    // Metin Ekle butonunu gizle (artık çift tıklama kullanılıyor)
    if (addTextBtn) {
        addTextBtn.style.display = 'none';
        const textFormatControls = document.getElementById('textFormatControls');
        if (textFormatControls) textFormatControls.style.display = 'flex';
    }
    if (closeBtn) closeBtn.addEventListener('click', closePdfViewer);
    if (saveBtn) saveBtn.addEventListener('click', savePdfWithText);
});

// Metin elementi ekle
function addTextElement(x, y) {
    const overlay = document.getElementById('textOverlay');
    const textSize = document.getElementById('textSize').value;
    const textColor = document.getElementById('textColor').value;
    const textFont = document.getElementById('textFont').value;
    
    const textDiv = document.createElement('div');
    textDiv.className = 'editable-text';
    textDiv.contentEditable = true;
    textDiv.style.left = x + 'px';
    textDiv.style.top = y + 'px';
    textDiv.style.fontSize = textSize + 'px';
    textDiv.style.color = textColor;
    textDiv.style.fontFamily = textFont;
    textDiv.textContent = 'Yazınız...';
    
    // Metin elementi veri objesi
    const textData = {
        element: textDiv,
        page: pageNum,
        x: x,
        y: y,
        text: '',
        size: textSize,
        color: textColor,
        font: textFont
    };
    
    // Metni güncelle (her değişiklikte)
    textDiv.addEventListener('input', function() {
        const text = textDiv.textContent.trim();
        textData.text = text;
        console.log('Text updated:', text);
    });
    
    // Blur olduğunda placeholder'ı kontrol et
    textDiv.addEventListener('blur', function() {
        const text = textDiv.textContent.trim();
        if (text === 'Yazınız...') {
            textData.text = '';
        } else {
            textData.text = text;
        }
        console.log('Text on blur:', textData.text);
    });
    
    // Focus olduğunda placeholder'ı temizle
    textDiv.addEventListener('focus', function() {
        if (textDiv.textContent.trim() === 'Yazınız...') {
            textDiv.textContent = '';
        }
    });
    
    // Sürükleme (Ctrl tuşuyla)
    let isDragging = false;
    let startX, startY;
    
    textDiv.addEventListener('mousedown', function(e) {
        if (e.ctrlKey) {
            // Ctrl ile sürükle
            isDragging = true;
            startX = e.clientX - textDiv.offsetLeft;
            startY = e.clientY - textDiv.offsetTop;
            textDiv.style.cursor = 'move';
            e.preventDefault();
        }
    });
    
    const mouseMoveHandler = function(e) {
        if (isDragging) {
            const rect = overlay.getBoundingClientRect();
            const newLeft = e.clientX - rect.left - startX;
            const newTop = e.clientY - rect.top - startY;
            textDiv.style.left = newLeft + 'px';
            textDiv.style.top = newTop + 'px';
            textData.x = newLeft;
            textData.y = newTop;
        }
    };
    
    const mouseUpHandler = function() {
        if (isDragging) {
            isDragging = false;
            textDiv.style.cursor = 'text';
        }
    };
    
    document.addEventListener('mousemove', mouseMoveHandler);
    document.addEventListener('mouseup', mouseUpHandler);
    
    // Silme (Delete veya Backspace ile boş içerik)
    textDiv.addEventListener('keydown', function(e) {
        if (e.key === 'Delete' && e.ctrlKey) {
            // Ctrl+Delete ile sil
            overlay.removeChild(textDiv);
            const index = textElements.indexOf(textData);
            if (index > -1) {
                textElements.splice(index, 1);
            }
            e.preventDefault();
        }
    });
    
    textElements.push(textData);
    overlay.appendChild(textDiv);
    
    // Focus ver ve içeriği seç
    textDiv.focus();
    if (window.getSelection && document.createRange) {
        const range = document.createRange();
        range.selectNodeContents(textDiv);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
    }
}

// PDF'i kaydet
async function savePdfWithText() {
    console.log('Save başladı, textElements:', textElements);
    
    // Boş metinleri filtrele
    const validTexts = textElements.filter(t => t.text && t.text.trim() && t.text !== 'Yazınız...');
    
    if (!currentFile || validTexts.length === 0) {
        alert('Lütfen en az bir metin ekleyin (boş metinler kaydedilmez)');
        return;
    }
    
    showLoading();
    
    try {
        const formData = new FormData();
        formData.append('file', currentFile);
        
        // Metin verilerini JSON olarak ekle (sadece geçerli olanlar)
        const textsData = validTexts.map(t => ({
            text: t.text,
            page: t.page,
            x: t.x / scale, // Scale'i geri çevir
            y: t.y / scale,
            size: parseInt(t.size),
            color: t.color,
            font: t.font
        }));
        
        formData.append('texts', JSON.stringify(textsData));
        
        const response = await fetch('/api/add-text', {
            method: 'POST',
            body: formData
        });
        
        if (response.ok) {
            const blob = await response.blob();
            downloadFile(blob, 'duzenlenmis.pdf', 'PDF Düzenlendi!', 'PDF dosyanıza metin başarıyla eklendi.');
            closePdfViewer();
        } else {
            const error = await response.json();
            showMessage(error.error || 'Bir hata oluştu', true);
        }
    } catch (error) {
        showMessage('Bağlantı hatası: ' + error.message, true);
    } finally {
        hideLoading();
    }
}

// Viewer'ı kapat
function closePdfViewer() {
    document.getElementById('pdfViewer').style.display = 'none';
    pdfDoc = null;
    pageNum = 1;
    textElements = [];
    currentFile = null;
    addingText = false;
    
    // Text overlay'i temizle
    document.getElementById('textOverlay').innerHTML = '';
    document.getElementById('addTextBtn').classList.remove('active');
    document.getElementById('textFormatControls').classList.remove('active');
}

console.log('Script loaded successfully, all functions are ready');
