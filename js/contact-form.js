document.addEventListener('DOMContentLoaded', function () {
    console.log("Contact Form Script Loaded v3");

    const form = document.getElementById('form');
    // Ensure form exists before proceeding
    if (!form) {
        console.error("Contact form not found!");
        return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');

    // Modal Elements
    const successModal = document.getElementById('successModal');
    const closeModalBtn = document.getElementById('closeModalBtn');

    // Safety check for modal elements
    if (!successModal) {
        console.error("Success modal not found!");
        return;
    }

    const modalIcon = successModal.querySelector('.custom-modal-icon span');
    const modalTitle = successModal.querySelector('h3');
    const modalText = successModal.querySelector('p');

    // Function to open modal with custom content
    function openModal(isSuccess, message) {
        if (isSuccess) {
            modalIcon.className = 'lnr lnr-checkmark-circle';
            modalTitle.textContent = 'Success!';
            modalText.textContent = message || 'Your message has been sent successfully. We will get back to you soon.';
        } else {
            modalIcon.className = 'lnr lnr-cross-circle'; // Error icon
            modalTitle.textContent = 'Error';
            modalText.textContent = message || 'Something went wrong. Please try again.';
        }

        successModal.style.display = 'flex';
        // Small delay to allow display:flex to apply before opacity transition
        setTimeout(() => {
            successModal.classList.add('show');
        }, 10);
    }

    // Function to close modal
    function closeModal() {
        successModal.classList.remove('show');
        // Wait for transition to finish before hiding
        setTimeout(() => {
            successModal.style.display = 'none';
        }, 300);
    }

    // Event Listeners for closing modal
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', function (e) {
            e.preventDefault(); // Prevent any default action
            closeModal();
        });
    }

    if (successModal) {
        successModal.addEventListener('click', (e) => {
            if (e.target === successModal) {
                closeModal();
            }
        });
    }

    form.addEventListener('submit', async (e) => {
        e.preventDefault(); // STOP NATIVE SUBMISSION
        console.log("Form submission intercepted");

        const formData = new FormData(form);
        // access_key is now in the HTML, but we can keep this or rely on the hidden input.
        // If it's in HTML, we don't strictly need to append it again, but standard formData covers it.
        // formData.append("access_key", "ba7b68c0-1276-4462-abf5-fb748659d475"); 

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
                openModal(true); // Show success modal
                form.reset();
            } else {
                openModal(false, data.message); // Show error modal
            }

        } catch (error) {
            console.error("Form submission error:", error);
            openModal(false, "Something went wrong. Please check your connection and try again.");
        } finally {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }
    });

});
