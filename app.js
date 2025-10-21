// الصفحة الرئيسية
window.addEventListener('DOMContentLoaded', () => {


  const btnAr = document.getElementById('btnAr');
  const btnEn = document.getElementById('btnEn');

  const textsMain = {
    ar: {
      title: "متجر الإلكترونيات - ElectroStore",
      subtitle: "اكتشف أحدث أجهزة Apple من هواتف وسماعات ولابتوبات",
      products: "المنتجات",
      offers: "العروض",
      about: "من نحن",
      contact: "اتصل بنا"
    },
    en: {
      title: "ElectroStore - Electronics Store",
      subtitle: "Discover the latest Apple devices: Phones, Laptops & AirPods",
      products: "Products",
      offers: "Offers",
      about: "About",
      contact: "Contact"
    }
  };

  function switchLang(lang) {
    const t = textsMain[lang];

    if (document.getElementById('mainTitle')) {
      document.getElementById('mainTitle').textContent = t.title;
      document.getElementById('subTitle').textContent = t.subtitle;
      document.getElementById('navProducts').textContent = t.products;
      document.getElementById('navOffers').textContent = t.offers;
      document.getElementById('navAbout').textContent = t.about;
      document.getElementById('navContact').textContent = t.contact;
    }

    document.documentElement.lang = lang === 'ar' ? 'ar' : 'en';
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }

  btnAr.addEventListener('click', () => {
    switchLang('ar');
    btnAr.classList.add('active');
    btnEn.classList.remove('active');
  });

  btnEn.addEventListener('click', () => {
    switchLang('en');
    btnEn.classList.add('active');
    btnAr.classList.remove('active');
  });

 
  const links = document.querySelectorAll('.nav-link');
  links.forEach((link, index) => {
    link.style.opacity = '0';
    setTimeout(() => {
      link.style.transition = 'all 0.5s ease';
      link.style.opacity = '1';
      link.style.transform = 'translateY(0)';
    }, index * 200 + 800);
  });

});



// صفحة من نحن 
window.addEventListener('DOMContentLoaded', () => {

  
  const btnAr = document.getElementById('btnAr');
  const btnEn = document.getElementById('btnEn');

  const textsAbout = {
    ar: {
      aboutTitle: "من نحن",
      aboutSubtitle: "ElectroStore — حيث تلتقي الثقة بالتقنية ✨",
      aboutText: "ElectroStore ليس مجرد متجر إلكتروني، بل وجهة تُلهم كل من يبحث عن الأصالة والتميّز. نحن نؤمن أن التكنولوجيا الراقية تبدأ من تجربة المستخدم، لذلك نحرص على أن يكون كل تفاعل مع متجرنا تجربة فريدة تجمع بين الأمان، الثقة، والجمال. نوفّر منتجات Apple الأصلية بجودة مضمونة، وخدمة عملاء ترافقك من لحظة الشراء وحتى بعد التوصيل. هدفنا أن يشعر كل عميل أنه يتعامل مع فريق يقدّره ويثق به. لأننا ببساطة... نؤمن أن الجودة الحقيقية لا تحتاج دعاية، بل تجربة تُثبتها. 💎",
      values: "قيمنا",
      valuesText: "الشفافية — الجودة — الإخلاص — تجربة راقية بكل التفاصيل.",
      vision: "رؤيتنا",
      visionText: "أن نصبح المتجر العربي الأول لمنتجات Apple الأصلية بثقة لا تُقارن.",
      promise: "التزامنا",
      promiseText: "منتجات أصلية، شحن سريع، دعم فوري، وتجربة تسوّق تليق بك وبذوقك الرفيع."
    },
    en: {
      aboutTitle: "About Us",
      aboutSubtitle: "ElectroStore — Where Trust Meets Technology ✨",
      aboutText: "ElectroStore is more than just an online store — it's an experience that inspires confidence and passion for technology. We provide original Apple products with premium service. From purchase to delivery, every step is smooth and trustworthy. True quality proves itself. 💎",
      values: "Our Values",
      valuesText: "Transparency — Quality — Dedication — A premium experience in every detail.",
      vision: "Our Vision",
      visionText: "To become the leading Arabic destination for genuine Apple products with unmatched trust.",
      promise: "Our Commitment",
      promiseText: "Authentic products, fast shipping, instant support, and a shopping experience worthy of you."
    }
  };

 
  function switchLang(lang) {
    const t = textsAbout[lang];

    if (document.getElementById('aboutTitle')) {
      document.getElementById('aboutTitle').textContent = t.aboutTitle;
      document.getElementById('aboutSubtitle').textContent = t.aboutSubtitle;
      document.getElementById('aboutText').textContent = t.aboutText;
      document.querySelector('#card1 h3').textContent = t.values;
      document.querySelector('#card1 p').textContent = t.valuesText;
      document.querySelector('#card2 h3').textContent = t.vision;
      document.querySelector('#card2 p').textContent = t.visionText;
      document.querySelector('#card3 h3').textContent = t.promise;
      document.querySelector('#card3 p').textContent = t.promiseText;
    }

    document.documentElement.lang = lang === 'ar' ? 'ar' : 'en';
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }

  btnAr.addEventListener('click', () => {
    switchLang('ar');
    btnAr.classList.add('active');
    btnEn.classList.remove('active');
  });

  btnEn.addEventListener('click', () => {
    switchLang('en');
    btnEn.classList.add('active');
    btnAr.classList.remove('active');
  });

});
//منتجاتنا
document.addEventListener('DOMContentLoaded', () => {
  const btnAr = document.getElementById('btnAr');
  const btnEn = document.getElementById('btnEn');
  const pageTitle = document.getElementById('pageTitle');

  const labels = {
    productNames: document.querySelectorAll('.productName'),
    descs: document.querySelectorAll('.desc'),
    prices: document.querySelectorAll('.price')
  };

  const products = [
    { ar: 'iphone 15 pro max', en: 'iPhone 15 Pro Max', arDesc: 'هاتف ذكي مذهل مع أداء فائق', enDesc: 'Amazing smartphone with top performance' },
    { ar: 'iphone 16 pro', en: 'iPhone 16 Pro', arDesc: 'هاتف مبتكر مع ميزات متقدمة', enDesc: 'Innovative phone with advanced features' },
    { ar: 'iphone 14 pro max', en: 'iPhone 14 Pro Max', arDesc: 'هاتف ممتاز مع كاميرا قوية', enDesc: 'Excellent phone with powerful camera' },
    { ar: 'AirPods Pro', en: 'AirPods Pro', arDesc: 'سماعات لاسلكية مع صوت واضح ونقي', enDesc: 'Wireless headphones with clear sound' },
    { ar: 'Beats Studio3', en: 'Beats Studio3', arDesc: 'سماعات عالية الجودة لعشاق الموسيقى', enDesc: 'High-quality headphones for music lovers' },
    { ar: 'MacBook Pro 16', en: 'MacBook Pro 16', arDesc: 'لابتوب قوي للأعمال والمونتاج', enDesc: 'Powerful laptop for work and editing' },
    { ar: 'Dell XPS 13', en: 'Dell XPS 13', arDesc: 'لابتوب أنيق وقوي للاستخدام اليومي', enDesc: 'Sleek and powerful laptop for daily use' }
  ];

  btnAr.addEventListener('click', () => setLanguage('ar'));
  btnEn.addEventListener('click', () => setLanguage('en'));

  
  const initialLang = document.documentElement.lang || 'ar';
  setLanguage(initialLang);

  function setLanguage(lang) {
    if (lang === 'ar') {
      document.documentElement.lang = 'ar';
      document.documentElement.dir = 'rtl';
      btnAr.classList.add('active');
      btnEn.classList.remove('active');
      pageTitle.textContent = 'منتجاتنا';
      labels.productNames.forEach((el,i) => el.textContent = products[i].ar);
      labels.descs.forEach((el,i) => el.textContent = products[i].arDesc);
    } else {
      document.documentElement.lang = 'en';
      document.documentElement.dir = 'ltr';
      btnEn.classList.add('active');
      btnAr.classList.remove('active');
      pageTitle.textContent = 'Our Products';
      labels.productNames.forEach((el,i) => el.textContent = products[i].en);
      labels.descs.forEach((el,i) => el.textContent = products[i].enDesc);
    }
   
    document.querySelectorAll('.card').forEach((card, idx) => {
     
      card.style.transition = 'transform 0.8s cubic-bezier(0.68, -0.55, 0.27, 1.55), opacity 0.8s';
      card.style.transform = 'translateY(30px)';
      card.style.opacity = '0.85';
      setTimeout(() => {
        card.style.transform = 'translateY(0)';
        card.style.opacity = '1';
      }, idx * 120);
    });
  }
});
//صفحة عروضنا
document.addEventListener('DOMContentLoaded', () => {
  const btnAr = document.getElementById('btnAr');
  const btnEn = document.getElementById('btnEn');
  const pageTitle = document.getElementById('pageTitle');

  const labels = {
    productNames: document.querySelectorAll('.productName'),
    oldPriceLabel: document.querySelectorAll('.oldPriceLabel'),
    newPriceLabel: document.querySelectorAll('.newPriceLabel'),
    oldPrices: document.querySelectorAll('.oldPrice'),
    newPrices: document.querySelectorAll('.newPrice'),
  };

  const products = [
    { ar: 'iphone 15 pro max', en: 'iPhone 15 Pro Max' },
    { ar: 'iphone 16 pro', en: 'iPhone 16 Pro' },
    { ar: 'iphone 14 pro max', en: 'iPhone 14 Pro Max' }
  ];

  btnAr.addEventListener('click', () => setLanguage('ar'));
  btnEn.addEventListener('click', () => setLanguage('en'));

 
  const initialLang = document.documentElement.lang || 'ar';
  setLanguage(initialLang);

  function setLanguage(lang) {
    if (lang === 'ar') {
      document.documentElement.lang = 'ar';
      document.documentElement.dir = 'rtl';
      btnAr.classList.add('active');
      btnEn.classList.remove('active');
      pageTitle.textContent = 'عروضات';
      labels.oldPriceLabel.forEach(el => el.textContent = 'السعر القديم');
      labels.newPriceLabel.forEach(el => el.textContent = 'السعر بعد التخفيض');
      labels.productNames.forEach((el,i) => el.textContent = products[i].ar);
    } else {
      document.documentElement.lang = 'en';
      document.documentElement.dir = 'ltr';
      btnEn.classList.add('active');
      btnAr.classList.remove('active');
      pageTitle.textContent = 'Offers';
      labels.oldPriceLabel.forEach(el => el.textContent = 'Old Price');
      labels.newPriceLabel.forEach(el => el.textContent = 'New Price');
      labels.productNames.forEach((el,i) => el.textContent = products[i].en);
    }

   
    document.querySelectorAll('.card').forEach((card, idx) => {
      card.style.transition = 'transform 0.8s cubic-bezier(0.68, -0.55, 0.27, 1.55), opacity 0.8s';
      card.style.transform = 'translateY(30px)';
      card.style.opacity = '0.9';
      setTimeout(() => {
        card.style.transform = 'translateY(0)';
        card.style.opacity = '1';
      }, idx * 120);
    });
    //صفحة تواصلو معنا
  }document.addEventListener('DOMContentLoaded', () => {
  const btnAr = document.getElementById('btnAr');
  const btnEn = document.getElementById('btnEn');
  const form = document.getElementById('contactForm');
  
 
  if ('Notification' in window) {
    Notification.requestPermission();
  }

  btnAr.addEventListener('click', () => setLanguage('ar'));
  btnEn.addEventListener('click', () => setLanguage('en'));

  function setLanguage(lang) {
    const elements = {
      contactTitle: document.getElementById('contactTitle'),
      contactSubtitle: document.getElementById('contactSubtitle'),
      contactText: document.getElementById('contactText'),
      name: document.getElementById('name'),
      email: document.getElementById('email'),
      message: document.getElementById('message'),
      sendBtn: document.getElementById('sendBtn'),
    };

    if (lang === 'ar') {
      document.documentElement.lang = 'ar';
      document.documentElement.dir = 'rtl';
      btnAr.classList.add('active');
      btnEn.classList.remove('active');

      elements.contactTitle.textContent = 'اتصل بنا';
      elements.contactSubtitle.textContent = 'ElectroStore — نحن هنا لمساعدتك ✨';
      elements.contactText.textContent = 'يمكنك التواصل معنا في أي وقت لأي استفسار أو دعم فني. 💎';
      elements.name.placeholder = 'الاسم';
      elements.email.placeholder = 'البريد الإلكتروني';
      elements.message.placeholder = 'رسالتك';
      elements.sendBtn.textContent = 'إرسال';
    } else {
      document.documentElement.lang = 'en';
      document.documentElement.dir = 'ltr';
      btnEn.classList.add('active');
      btnAr.classList.remove('active');

      elements.contactTitle.textContent = 'Contact Us';
      elements.contactSubtitle.textContent = 'ElectroStore — We’re here to help ✨';
      elements.contactText.textContent = 'You can contact us anytime for inquiries or technical support. 💎';
      elements.name.placeholder = 'Name';
      elements.email.placeholder = 'Email';
      elements.message.placeholder = 'Your message';
      elements.sendBtn.textContent = 'Send';
    }
  }

  
  function showNotification(title, body) {
    if (!('Notification' in window)) {
      alert(body);
      return;
    }
    
    if (Notification.permission === 'granted') {
      new Notification(title, {
        body: body,
        icon: '/favicon.ico', 
        badge: '/favicon.ico'
      });
    } else if (Notification.permission !== 'denied') {
      Notification.requestPermission().then(permission => {
        if (permission === 'granted') {
          showNotification(title, body);
        }
      });
    }
  }

 
  const sendBtn = document.getElementById('sendBtn');
  sendBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const lang = document.documentElement.lang;
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (name === '' || email === '' || message === '') {
      const errorMsg = lang === 'ar' 
        ? 'يرجى تعبئة جميع الحقول قبل الإرسال ✨'
        : 'Please fill in all fields before sending ✨';
      showNotification(
        lang === 'ar' ? 'تنبيه' : 'Alert',
        errorMsg
      );
      return;
    }

    const successTitle = lang === 'ar' ? 'تم الإرسال بنجاح' : 'Message Sent';
    const successMsg = lang === 'ar'
      ? `شكراً ${name}! تم إرسال رسالتك بنجاح ✅`
      : `Thank you ${name}! Your message has been sent successfully ✅`;
    
    showNotification(successTitle, successMsg);
    
    document.getElementById('name').value = '';
    document.getElementById('email').value = '';
    document.getElementById('message').value = '';
  });

  
  document.getElementById('year').textContent = new Date().getFullYear();
});

const contactInfoInline = document.querySelector('.contact-info-inline');

function updateContactInline(lang){
  if(lang === 'ar'){
    contactInfoInline.innerHTML = `
      <p>📞 +967 77 123 4567</p>
      <p>✉️ info@electrostore.com</p>
      <p>📸 <a href="https://instagram.com/electrostore" target="_blank">@electrostore</a></p>
    `;
  } else {
    contactInfoInline.innerHTML = `
      <p>📞 +967 77 123 4567</p>
      <p>✉️ info@electrostore.com</p>
      <p>📸 <a href="https://instagram.com/electrostore" target="_blank">@electrostore</a></p>
    `;
  }
}

btnAr.addEventListener('click', () => updateContactInline('ar'));
btnEn.addEventListener('click', () => updateContactInline('en'));


});
