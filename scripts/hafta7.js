// Tema değiştirme
const temaButonu = document.getElementById('temaButonu');

temaButonu.addEventListener('click', function () {
    document.body.classList.toggle('dark-theme');
    if (document.body.classList.contains('dark-theme')) {
        temaButonu.textContent = 'Açık Temaya Geç';
    } else {
        temaButonu.textContent = 'Koyu Temaya Geç';
    }
});

// Form özeti oluşturma
const basvuruForm = document.getElementById('basvuruForm');
const sonucAlani = document.getElementById('sonucAlani');

basvuruForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const adSoyad = document.getElementById('adSoyad').value.trim();
    const eposta = document.getElementById('eposta').value.trim();
    const bolum = document.getElementById('bolum').value.trim();
    const sinif = document.getElementById('sinif').value;
    const oturum = document.getElementById('oturum').value;
    const katilimTuru = document.getElementById('katilimTuru').value;
    const mesaj = document.getElementById('mesaj').value.trim();
    const kvkk = document.getElementById('kvkk').checked;

    // Zorunlu alan kontrolü
    if (!adSoyad || !eposta || !bolum || !sinif || !oturum || !katilimTuru) {
        sonucAlani.className = 'alert rounded-4 p-4 hata';
        sonucAlani.innerHTML = '<strong>Uyarı:</strong> Lütfen tüm zorunlu alanları doldurunuz.';
        return;
    }

    if (!kvkk) {
        sonucAlani.className = 'alert rounded-4 p-4 hata';
        sonucAlani.innerHTML = '<strong>Uyarı:</strong> Devam etmek için KVKK onayını vermeniz gerekmektedir.';
        return;
    }

    // Başvuru özeti oluştur
    sonucAlani.className = 'alert rounded-4 p-4 ozet-goster';
    sonucAlani.innerHTML = `
        <h5 class="fw-bold mb-3">Başvuru Özeti</h5>
        <div class="row g-2">
            <div class="col-sm-6"><strong>Ad Soyad:</strong> ${adSoyad}</div>
            <div class="col-sm-6"><strong>E-posta:</strong> ${eposta}</div>
            <div class="col-sm-6"><strong>Bölüm:</strong> ${bolum}</div>
            <div class="col-sm-6"><strong>Sınıf:</strong> ${sinif}</div>
            <div class="col-sm-6"><strong>Oturum:</strong> ${oturum}</div>
            <div class="col-sm-6"><strong>Katılım Türü:</strong> ${katilimTuru}</div>
            ${mesaj ? `<div class="col-12"><strong>Mesaj:</strong> ${mesaj}</div>` : ''}
        </div>
        <p class="mt-3 mb-0 text-success fw-semibold">Başvurunuz başarıyla alındı!</p>
    `;

    // Sonuç alanına kaydır
    sonucAlani.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

// Formu temizle
const temizleBtn = document.getElementById('temizleBtn');

temizleBtn.addEventListener('click', function () {
    basvuruForm.reset();
    sonucAlani.className = 'alert rounded-4 p-4';
    sonucAlani.innerHTML = '<p class="mb-0 text-secondary">Henüz başvuru özeti oluşturulmadı. Formu doldurduktan sonra sonuç burada görünecek.</p>';
});
