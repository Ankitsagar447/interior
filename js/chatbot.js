document.addEventListener('DOMContentLoaded', function() {
    const chatbotToggleBtn = document.getElementById('chatbot-toggle-btn');
    const chatbotWindow = document.getElementById('chatbot-window');
    
    // Close buttons
    const closeBtn1 = document.getElementById('chatbot-close-btn');
    const closeBtn2 = document.getElementById('chatbot-close-btn-2');
    
    // View switching
    const openFormBtn = document.getElementById('chatbot-open-form-btn');
    const backBtn = document.getElementById('chatbot-back-btn');
    
    // Form elements
    const chatbotForm = document.getElementById('chatbot-form');
    const chatbotSuccessMsg = document.getElementById('chatbot-success-msg');
    const submitBtn = chatbotForm ? chatbotForm.querySelector('button[type="submit"]') : null;

    // Toggle chatbot window
    if (chatbotToggleBtn) {
        chatbotToggleBtn.addEventListener('click', function() {
            chatbotWindow.classList.toggle('open');
        });
    }

    // Close chatbot window
    function closeChatbot() {
        chatbotWindow.classList.remove('open');
        // Reset to links view after a short delay so the transition is hidden
        setTimeout(() => {
            chatbotWindow.classList.remove('show-form');
        }, 300);
    }

    if (closeBtn1) closeBtn1.addEventListener('click', closeChatbot);
    if (closeBtn2) closeBtn2.addEventListener('click', closeChatbot);

    // Switch to Form View
    if (openFormBtn) {
        openFormBtn.addEventListener('click', function() {
            chatbotWindow.classList.add('show-form');
        });
    }

    // Switch to Links View (Back)
    if (backBtn) {
        backBtn.addEventListener('click', function() {
            chatbotWindow.classList.remove('show-form');
        });
    }

    // Handle form submission
    if (chatbotForm) {
        chatbotForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const formData = new FormData(chatbotForm);
            const originalText = submitBtn.textContent;
            
            submitBtn.textContent = "Sending...";
            submitBtn.disabled = true;

            try {
                const response = await fetch("https://api.web3forms.com/submit", {
                    method: "POST",
                    body: formData
                });

                const data = await response.json();

                if (response.ok) {
                    chatbotForm.style.display = 'none';
                    chatbotSuccessMsg.style.display = 'block';
                    chatbotForm.reset();
                } else {
                    alert(data.message || "Something went wrong. Please try again.");
                }

            } catch (error) {
                console.error("Form submission error:", error);
                alert("Something went wrong. Please check your connection and try again.");
            } finally {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }
        });
    }
});
