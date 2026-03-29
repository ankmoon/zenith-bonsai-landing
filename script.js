// Supabase Configuration
const SUPABASE_URL = 'https://ldvfdkpuelguejcqkwiu.supabase.co';
const SUPABASE_KEY = 'sb_publishable_q1_sTTsVuShZW9tjJCSOew_ItpE4zj8';
const supabase = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// Intersection Observer for Animations
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
    // Start observing elements
    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });

    // Form Submission
    const leadForm = document.getElementById('leadForm');
    const submitBtn = document.getElementById('submitBtn');
    const formMessage = document.getElementById('formMessage');

    if (leadForm) {
        leadForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            // UI State
            submitBtn.disabled = true;
            submitBtn.innerText = 'Đang gửi...';
            formMessage.innerText = '';
            formMessage.className = 'form-status';

            const formData = new FormData(leadForm);
            const data = {
                full_name: formData.get('name'),
                email: formData.get('email'),
                phone: formData.get('phone'),
                category: formData.get('category'),
                message: formData.get('message')
            };

            try {
                const { error } = await supabase
                    .from('bonsai_leads')
                    .insert([data]);

                if (error) throw error;

                // Success
                formMessage.innerText = 'Cảm ơn bạn! Chúng tôi sẽ liên hệ lại sớm nhất.';
                formMessage.classList.add('success-msg');
                leadForm.reset();
            } catch (err) {
                console.error('Error submitting lead:', err);
                formMessage.innerText = 'Đã có lỗi xảy ra. Vui lòng thử lại sau.';
                formMessage.classList.add('error-msg');
            } finally {
                submitBtn.disabled = false;
                submitBtn.innerText = 'Đăng ký ngay';
            }
        });
    }

    // Scroll Indicator Behavior
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = '0 5px 20px rgba(0,0,0,0.05)';
            header.style.padding = '1rem 0';
        } else {
            header.style.background = 'transparent';
            header.style.boxShadow = 'none';
            header.style.padding = '2rem 0';
        }
    });
});
