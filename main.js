// ===== main.js : شرح كل سطر =====

// 1) قائمة الجوال -------------------------------------------------
// نجلب زر القائمة من الصفحة باستخدام الـ id
const menuBtn = document.getElementById("menu-btn");
// نجلب قائمة الروابط
const menuList = document.getElementById("menu-list");

// نتأكد أن العنصرين موجودان قبل استخدامهما (حتى لا يحدث خطأ)
if (menuBtn && menuList) {
  // عند الضغط على الزر ننفذ هذه الدالة
  menuBtn.addEventListener("click", function () {
    // toggle: إذا الكلاس open موجود يحذفه، وإذا غير موجود يضيفه
    const isOpen = menuList.classList.toggle("open");
    // نحدّث السمة aria-expanded ليعرف قارئ الشاشة حالة القائمة
    menuBtn.setAttribute("aria-expanded", isOpen);
  });
}

// 2) التحقق من نموذج الاتصال ------------------------------------
// نجلب النموذج (يوجد فقط في صفحة Contact)
const form = document.getElementById("contact-form");

if (form) {
  // عند محاولة إرسال النموذج
  form.addEventListener("submit", function (event) {
    // نمنع الإرسال الافتراضي (إعادة تحميل الصفحة)
    event.preventDefault();

    // نقرأ قيم الحقول ونحذف الفراغات من البداية والنهاية بـ trim
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    // متغير يخبرنا هل كل البيانات صحيحة
    let valid = true;

    // نمسح أي رسائل خطأ أو نجاح سابقة
    document.getElementById("name-error").textContent = "";
    document.getElementById("email-error").textContent = "";
    document.getElementById("subject-error").textContent = "";
    document.getElementById("message-error").textContent = "";
    document.getElementById("form-status").textContent = "";

    // تحقق الاسم: لا يقل عن حرفين
    if (name.length < 2) {
      document.getElementById("name-error").textContent = "الرجاء كتابة الاسم (حرفان على الأقل).";
      valid = false;
    }

    // تحقق البريد: نمط بسيط (نص @ نص . نص) بدون فراغات
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      document.getElementById("email-error").textContent = "الرجاء كتابة بريد إلكتروني صحيح.";
      valid = false;
    }

    // تحقق الموضوع: غير فارغ
    if (subject === "") {
      document.getElementById("subject-error").textContent = "الرجاء كتابة الموضوع.";
      valid = false;
    }

    // تحقق الرسالة: لا تقل عن 10 أحرف
    if (message.length < 10) {
      document.getElementById("message-error").textContent = "الرسالة قصيرة جداً (10 أحرف على الأقل).";
      valid = false;
    }

    // إذا كل شيء صحيح نعرض رسالة نجاح ونفرّغ النموذج
    if (valid) {
      document.getElementById("form-status").textContent = "شكراً " + name + "، تم استلام رسالتك بنجاح.";
      form.reset();
    }
  });
}
