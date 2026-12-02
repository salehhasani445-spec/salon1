const form = document.getElementById('bookingForm');
const message = document.getElementById('message');
const scriptURL = 'YOUR_SCRIPT_URL'; // ← آدرس گوگل خودت رو اینجا بذار

// تنظیم تاریخ امروز به شمسی
const todayJalali = new Intl.DateTimeFormat('fa-IR', { year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
document.getElementById('date').value = todayJalali;

// 🌟 این بخش جدید: خواندن اسم خدمت از لینک (URL) و انتخاب خودکار آن
window.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const serviceParam = urlParams.get('service');
    if (serviceParam) {
        const serviceSelect = document.getElementById('service');
        // چک میکنیم آیا گزینه ای با این اسم وجود دارد یا نه
        for (let i = 0; i < serviceSelect.options.length; i++) {
            if (serviceSelect.options[i].value === serviceParam) {
                serviceSelect.selectedIndex = i;
                break;
            }
        }
    }
});

function showMessage(text, type) {
  message.textContent = text;
  message.className = 'message ' + type;
  setTimeout(() => { message.className = 'message'; }, 4000);
}

form.addEventListener('submit', function(e) {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const service = document.getElementById('service').value;
  const date = document.getElementById('date').value;
  const time = document.getElementById('time').value;

  if (!/^09\d{9}$/.test(phone)) {
    showMessage('شماره موبایل معتبر نیست.', 'error');
    return;
  }

  const formData = new FormData();
  formData.append('name', name);
  formData.append('phone', phone);
  formData.append('service', service);
  formData.append('date', date);
  formData.append('time', time);

  showMessage('در حال ثبت نوبت...', 'success');

  fetch(scriptURL, { method: 'POST', body: formData })
    .then(response => response.json())
    .then(response => {
      if (response.result === "success") {
        showMessage('نوبت شما با موفقیت ثبت شد. ✅', 'success');
        form.reset(); 
        document.getElementById('date').value = todayJalali; 
      } else {
        showMessage('خطا در ثبت: ' + response.error, 'error');
      }
    })
    .catch(error => {
      showMessage('خطا در ارتباط با سرور. لطفاً دوباره تلاش کنید.', 'error');
    });
});