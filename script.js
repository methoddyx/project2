document.addEventListener('DOMContentLoaded', function() {
    const webhookInput = document.getElementById('webhookUrl');
    const deleteBtn = document.getElementById('deleteBtn');
    const resultDiv = document.getElementById('result');
    const loadingDiv = document.getElementById('loading');
    
    function isValidWebhookUrl(url) {
        const discordWebhookRegex = /^https:\/\/(discord\.com|discordapp\.com)\/api\/webhooks\/\d+\/[A-Za-z0-9_-]+$/;
        return discordWebhookRegex.test(url);
    }
    
    function showResult(message, isSuccess) {
        resultDiv.textContent = message;
        resultDiv.className = '';
        resultDiv.classList.add(isSuccess ? 'success' : 'error');
    }
    
    function showLoading(show) {
        loadingDiv.style.display = show ? 'block' : 'none';
    }
    
    async function deleteWebhook(url) {
        try {
            showLoading(true);
            
            const response = await fetch(url, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            
            if (response.ok) {
                showResult('✅ Webhook deleted successfully!', true);
                webhookInput.value = '';
                deleteBtn.disabled = true;
            } else {
                throw new Error(`Error ${response.status}: ${response.statusText}`);
            }
        } catch (error) {
            showResult(`❌ Failed to delete: ${error.message}`, false);
        } finally {
            showLoading(false);
        }
    }
    
    webhookInput.addEventListener('input', function() {
        const url = webhookInput.value.trim();
        
        if (url && isValidWebhookUrl(url)) {
            deleteBtn.disabled = false;
            showResult('✅ Valid webhook URL. Click "Delete Webhook" to remove it.', true);
        } else if (url) {
            deleteBtn.disabled = true;
            showResult('❌ Invalid webhook URL format. Please check the URL.', false);
        } else {
            deleteBtn.disabled = true;
            showResult('Paste a webhook URL to delete it', false);
        }
    });
    
    deleteBtn.addEventListener('click', function() {
        const url = webhookInput.value.trim();
        
        if (url && isValidWebhookUrl(url)) {
            if (confirm('Are you sure you want to delete this webhook? This action cannot be undone.')) {
                deleteWebhook(url);
            }
        }
    });
    
    webhookInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' && !deleteBtn.disabled) {
            deleteBtn.click();
        }
    });
    
    webhookInput.focus();
});