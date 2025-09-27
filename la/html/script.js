// ==================== تنبيهات أزرار submit ====================
document.addEventListener("DOMContentLoaded", function() {
    // تحديد كل أزرار submit في الفورم
    const submitButtons = document.querySelectorAll('input[type="submit"]');

    submitButtons.forEach(button => {
        button.addEventListener('click', function(event) {
            event.preventDefault(); // يمنع الفورم من الإرسال التجريبي
            alert("تم الضغط على الزر! (يمكن تعديل هذا للتفاعل الفعلي لاحقًا)");
        });
    });
});

// ==================== تأثير hover إضافي للبطاقات ====================
const cards = document.querySelectorAll('.project-card');

cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = "scale(1.05)";
        card.style.boxShadow = "0 10px 20px rgba(0,0,0,0.2)";
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = "scale(1)";
        card.style.boxShadow = "0 4px 8px rgba(0,0,0,0.1)";
    });
});

// ==================== مثال تفاعل القوائم المنسدلة (جاهز لو أضفنا زر لاحقًا) ====================
// const navToggle = document.querySelector('.nav-toggle');
// navToggle.addEventListener('click', () => {
//     document.querySelector('.nav-list').classList.toggle('open');
// });