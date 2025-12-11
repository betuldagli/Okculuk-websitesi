// DOMContentLoaded etkinliği ile, sayfa tamamen yüklendiğinde bu kod bloğu çalıştırılır.
document.addEventListener('DOMContentLoaded', () => {
    // custom-select-icon adındaki öğeyi seçiyoruz.
    const selectIcon = document.getElementById('custom-select-icon');
    // custom-select-menu adındaki öğeyi seçiyoruz.
    const selectMenu = document.getElementById('custom-select-menu');
    // current-icon adındaki öğeyi seçiyoruz.
    const themeIcon = document.getElementById('current-icon');

    // custom-select-icon'a tıklandığında menünün görünür olup olmadığını kontrol eder.
    selectIcon.addEventListener('click', () => {
        selectMenu.style.display = selectMenu.style.display === 'block' ? 'none' : 'block';
    });

    // custom-select-menu'de herhangi bir öğeye tıklandığında çalışır.
    selectMenu.addEventListener('click', (event) => {
        // Tıklanan öğenin custom-select-item sınıfına sahip olup olmadığını kontrol eder.
        const item = event.target.closest('.custom-select-item');
        if (item) {
            // Tıklanan öğenin tema ve ikon sınıfını alır.
            const theme = item.getAttribute('data-value');
            const iconClass = item.getAttribute('data-icon');
            // Mevcut ikon sınıfını günceller.
            themeIcon.className = `bi ${iconClass}`;
            // Sayfa temasını günceller.
            document.body.className = `${theme}-theme`;
            // Menü kapatılır.
            selectMenu.style.display = 'none';
            // Tema seçimi yerel depolamada saklanır.
            localStorage.setItem('theme', theme);
        }
    });

    // Sayfa yüklendiğinde, yerel depolamadaki tema değeri alınır. Varsayılan olarak 'light' kullanılır.
    const currentTheme = localStorage.getItem('theme') || 'light';
    // Mevcut tema için uygun ikon sınıfını alır.
    const currentIconClass = document.querySelector(`.custom-select-item[data-value="${currentTheme}"]`).getAttribute('data-icon');
    // Sayfa temasını uygular.
    document.body.className = `${currentTheme}-theme`;
    themeIcon.className = `bi ${currentIconClass}`;

    // contact-content alanındaki h2, p, h3 ve img öğelerini seçer.
    const elements = document.querySelectorAll('#contact-content h2, #contact-content p, #contact-content h3, #contact-content img');
    // Her bir öğeyi sırayla görüntülemek için bir zamanlayıcı ayarlar.
    elements.forEach((element, index) => {
        setTimeout(() => {
            element.classList.add('fade-in-up');
        }, index * 100);  // Her öğe 100 ms aralıklarla görünür hale gelir.
    });
});

// DOMContentLoaded etkinliği ile, sayfa tamamen yüklendiğinde bu kod bloğu çalıştırılır.
document.addEventListener('DOMContentLoaded', function () {
    // carouselExampleCaptions adlı carouseli seçer.
    var carousel = document.querySelector('#carouselExampleCaptions');
    // Bootstrap Carousel örneğini başlatır.
    var carouselInstance = new bootstrap.Carousel(carousel);

    // .card sınıfındaki .btn-primary butonları seçer.
    document.querySelectorAll('.card .btn-primary').forEach(function (button) {
        // Her bir butona tıklama olayını dinler.
        button.addEventListener('click', function (event) {
            // Tıklanan butona göre ilgili slaytı gösterir.
            var slideIndex = button.getAttribute('data-slide-to');
            carouselInstance.to(parseInt(slideIndex)); // İlgili slayta gider.
        });
    });
});

// DOMContentLoaded etkinliği ile, sayfa tamamen yüklendiğinde bu kod bloğu çalıştırılır.
document.addEventListener('DOMContentLoaded', function () {
    // navbar-toggler öğesini seçer.
    const toggler = document.querySelector('.navbar-toggler');
    // nav öğesini seçer.
    const nav = document.querySelector('.nav');

    // navbar-toggler'a tıklandığında nav menüsünü gösterir veya gizler.
    toggler.addEventListener('click', function () {
        nav.classList.toggle('show');
    });
});

// DOMContentLoaded etkinliği ile, sayfa tamamen yüklendiğinde bu kod bloğu çalıştırılır.
document.addEventListener('DOMContentLoaded', function () {
    // menu-toggle öğesini seçer.
    const menuToggle = document.querySelector('.menu-toggle');
    // nav ul öğesini seçer.
    const navbarMenu = document.querySelector('nav ul');

    // menu-toggle öğesine tıklandığında navbar menüsünü açar veya kapatır.
    menuToggle.addEventListener('click', function () {
        navbarMenu.classList.toggle('active');
    });
});

// DOMContentLoaded etkinliği ile, sayfa tamamen yüklendiğinde bu kod bloğu çalıştırılır.
document.addEventListener('DOMContentLoaded', function () {
    // menu-toggle öğesini seçer.
    const menuToggle = document.querySelector('.menu-toggle');
    // mobile-nav öğesini seçer.
    const mobileNav = document.querySelector('.mobile-nav');
    // close-menu öğesini seçer.
    const closeMenu = document.querySelector('.close-menu');

    // menu-toggle öğesine tıklandığında mobil menüyü ekrana getirir.
    menuToggle.addEventListener('click', function () {
        mobileNav.style.transform = 'translateX(0)';
    });

    // close-menu öğesine tıklandığında mobil menüyü kapatır.
    closeMenu.addEventListener('click', function () {
        mobileNav.style.transform = 'translateX(100%)';
    });
});

// DOMContentLoaded etkinliği ile, sayfa tamamen yüklendiğinde bu kod bloğu çalıştırılır.
document.addEventListener('DOMContentLoaded', () => {
    // bow-card sınıfına sahip tüm öğeleri seçer.
    const bowCards = document.querySelectorAll('.bow-card');

    // Her bir bow-card öğesine tıklama olayını dinler.
    bowCards.forEach(card => {
        card.addEventListener('click', () => {
            // Tıklanan bow-card öğesini çevirir.
            card.classList.toggle('flipped');
        });
    });
});

// scroll etkinliği ile, sayfa kaydırıldığında bu kod bloğu çalıştırılır.
document.addEventListener("scroll", function () {
    // first-div, second-div ve third-div öğelerini seçer.
    const firstDiv = document.getElementById("first-div");
    const secondDiv = document.getElementById("second-div");
    const thirdDiv = document.getElementById("third-div");

    // Ekran yüksekliğinin 1/3'ü kadar bir tetikleme noktası ayarlar.
    const triggerPoint = window.innerHeight / 1.3;

    // Her div öğesi için, tetikleme noktasına ulaşıp ulaşmadığını kontrol eder.
    if (firstDiv.getBoundingClientRect().top < triggerPoint) {
        firstDiv.classList.add("fade-in");
    }

    if (secondDiv.getBoundingClientRect().top < triggerPoint) {
        secondDiv.classList.add("fade-in");
    }

    if (thirdDiv.getBoundingClientRect().top < triggerPoint) {
        thirdDiv.classList.add("fade-in");
    }
});
