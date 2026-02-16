/**
 * EMD Minisite Template - Form Handler
 * Handles contact form submission to n8n webhook
 */

(function() {
    'use strict';

    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initForm);
    } else {
        initForm();
    }

    function initForm() {
        const form = document.getElementById('contact-form');
        if (!form) {
            console.warn('Contact form not found');
            return;
        }

        form.addEventListener('submit', handleSubmit);
    }

    async function handleSubmit(e) {
        e.preventDefault();

        // Check if SITE_CONFIG is loaded
        if (typeof SITE_CONFIG === 'undefined') {
            console.error('SITE_CONFIG not loaded. Form cannot be submitted.');
            showError('Configuration error. Please refresh the page and try again.');
            return;
        }

        // Get form elements
        const form = e.target;
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.textContent;

        // Validate form before submission
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        // Disable submit button and show loading state
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';

        // Collect form data
        const formData = new FormData(form);
        const data = {
            // Contact information
            name: formData.get('name')?.trim() || '',
            email: formData.get('email')?.trim() || '',
            phone: formData.get('phone')?.trim() || '',
            business_name: formData.get('business_name')?.trim() || '',
            location: formData.get('location')?.trim() || '',

            // Service and message
            service_interest: formData.get('service_interest') || '',
            message: formData.get('message')?.trim() || '',

            // Site metadata (from config)
            site_source: SITE_CONFIG.site_id,
            domain: SITE_CONFIG.domain,
            site_name: SITE_CONFIG.site_name,

            // Submission metadata
            timestamp: new Date().toISOString(),
            user_agent: navigator.userAgent,
            referrer: document.referrer || 'direct',
            page_url: window.location.href,

            // Browser/device info for analytics
            screen_resolution: `${window.screen.width}x${window.screen.height}`,
            viewport_size: `${window.innerWidth}x${window.innerHeight}`,
            language: navigator.language || navigator.userLanguage,
            timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        };

        // Add location info if available
        if (SITE_CONFIG.has_location) {
            data.city = SITE_CONFIG.city;
            data.county = SITE_CONFIG.county;
        }

        try {
            // Submit to n8n webhook
            const response = await fetch(SITE_CONFIG.webhook_url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            });

            if (response.ok) {
                // Success - show success message
                showSuccess(form);

                // Fire Google Analytics event if available
                trackConversion(data);

                // Optional: Fire Facebook Pixel event
                trackFacebookPixel(data);

            } else {
                // Server error
                throw new Error(`Server responded with status: ${response.status}`);
            }

        } catch (error) {
            console.error('Form submission error:', error);

            // Re-enable button
            submitBtn.disabled = false;
            submitBtn.textContent = originalBtnText;

            // Show error message with fallback
            showError(
                'Sorry, there was an error sending your message. ' +
                'Please call us directly at ' + SITE_CONFIG.phone +
                ' or email ' + SITE_CONFIG.email
            );
        }
    }

    function showSuccess(form) {
        // Replace form with success message
        const successHTML = `
            <div class="success-message">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color: #10b981; margin: 0 auto 1rem;">
                    <circle cx="12" cy="12" r="10"></circle>
                    <polyline points="8 12 11 15 16 10"></polyline>
                </svg>
                <h3 style="color: #10b981; margin-bottom: 0.75rem;">Thank You! We'll Be In Touch Soon.</h3>
                <p style="color: #6b7280; margin-bottom: 1rem;">We typically respond within 2 hours during business hours (Mon-Fri, 9am-6pm).</p>
                <p style="color: #6b7280; font-size: 0.875rem;">
                    <strong>What happens next?</strong><br>
                    1. We'll review your enquiry<br>
                    2. One of our specialists will call or email you<br>
                    3. We'll discuss your requirements and provide a free quote
                </p>
            </div>
        `;

        form.innerHTML = successHTML;

        // Scroll to success message
        form.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    function showError(message) {
        // Create error alert
        const existingAlert = document.querySelector('.form-error-alert');
        if (existingAlert) {
            existingAlert.remove();
        }

        const alert = document.createElement('div');
        alert.className = 'form-error-alert';
        alert.style.cssText = `
            background-color: #fee2e2;
            border: 1px solid #ef4444;
            color: #991b1b;
            padding: 1rem;
            border-radius: 8px;
            margin-bottom: 1.5rem;
            display: flex;
            align-items: flex-start;
            gap: 0.75rem;
        `;

        alert.innerHTML = `
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="flex-shrink: 0;">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="8" x2="12" y2="12"></line>
                <line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
            <div>
                <strong style="display: block; margin-bottom: 0.25rem;">Submission Error</strong>
                ${message}
            </div>
        `;

        const form = document.getElementById('contact-form');
        form.insertBefore(alert, form.firstChild);

        // Scroll to error
        alert.scrollIntoView({ behavior: 'smooth', block: 'center' });

        // Auto-remove after 10 seconds
        setTimeout(() => alert.remove(), 10000);
    }

    function trackConversion(data) {
        // Google Analytics 4
        if (typeof gtag !== 'undefined') {
            gtag('event', 'generate_lead', {
                event_category: 'lead_generation',
                event_label: data.site_source,
                value: 1,
                currency: 'GBP',
                service_type: data.service_interest,
            });

            console.log('GA4 conversion tracked');
        }

        // Google Analytics Universal (legacy)
        if (typeof ga !== 'undefined') {
            ga('send', 'event', 'Form', 'Submit', data.site_source);
            console.log('GA Universal conversion tracked');
        }
    }

    function trackFacebookPixel(data) {
        // Facebook Pixel
        if (typeof fbq !== 'undefined') {
            fbq('track', 'Lead', {
                content_name: 'Contact Form',
                content_category: data.service_interest,
                value: 1,
                currency: 'GBP',
            });

            console.log('Facebook Pixel conversion tracked');
        }
    }

    // Optional: Add form field validation helpers
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    function validatePhone(phone) {
        // UK phone number validation (basic)
        const cleaned = phone.replace(/\s/g, '');
        return cleaned.length >= 10 && /^[\d\s\+\(\)-]+$/.test(phone);
    }

    // Add real-time validation (optional enhancement)
    function addRealtimeValidation() {
        const emailInput = document.getElementById('email');
        const phoneInput = document.getElementById('phone');

        if (emailInput) {
            emailInput.addEventListener('blur', function() {
                if (this.value && !validateEmail(this.value)) {
                    this.setCustomValidity('Please enter a valid email address');
                } else {
                    this.setCustomValidity('');
                }
            });
        }

        if (phoneInput) {
            phoneInput.addEventListener('blur', function() {
                if (this.value && !validatePhone(this.value)) {
                    this.setCustomValidity('Please enter a valid UK phone number');
                } else {
                    this.setCustomValidity('');
                }
            });
        }
    }

    // Initialize real-time validation when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', addRealtimeValidation);
    } else {
        addRealtimeValidation();
    }

})();
