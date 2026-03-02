// Mock JSON Data representing the backend AI pipeline payload
const ticketData = {
    "ticket_id": "TCK-12345",
    "customer": {
        "name": "Elena Rodriguez",
        "account_age_days": 180,
        "risk_tier": "Medium",
        "avg_monthly_transfer": "€2,500.00"
    },
    "suspicious_activity": {
        "amount": "€50,000",
        "timestamp": "2023-10-27 03:15:00",
        "type": "International Transfer",
        "location": "Moscow, RU",
        "ip_address": "192.168.1.104"
    },
    "ai_analysis": {
        "confidence_score": 88,
        "flag_reason": "AML Risk",
        "key_factors": [
            "Transfer of €50k at 3 AM local time.",
            "IP Address mismatch (Login from high-risk jurisdiction).",
            "Amount exceeds historical 30-day average by 400%."
        ]
    }
};

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Lucide Icons
    lucide.createIcons();

    // 2. Set current time (just for cosmetic realism)
    const timeEl = document.getElementById('current-time');
    if (timeEl) {
        const now = new Date();
        timeEl.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ' Local';
    }

    // 3. Populate DOM with Mock Data
    populateData();

    // 4. Setup Guardrail Interaction
    setupGuardrail();
});

function populateData() {
    // Left Panel: Customer Context
    document.getElementById('ticket-id').textContent = ticketData.ticket_id;
    document.getElementById('customer-name').textContent = ticketData.customer.name;
    document.getElementById('account-age').textContent = `${ticketData.customer.account_age_days} days`;
    document.getElementById('avg-monthly').textContent = ticketData.customer.avg_monthly_transfer;

    document.getElementById('txn-timestamp').textContent = ticketData.suspicious_activity.timestamp;
    document.getElementById('txn-amount').textContent = ticketData.suspicious_activity.amount;

    // Create subtext for location and IP
    const typeCell = document.getElementById('txn-type-cell');
    if (typeCell) {
        typeCell.innerHTML = `
            <div>${ticketData.suspicious_activity.type}</div>
            <div class="text-xs text-gray-500 mt-1 flex items-center gap-1">
                <i data-lucide="map-pin" class="w-3 h-3"></i> ${ticketData.suspicious_activity.location}
            </div>
            <div class="text-xs text-gray-500 flex items-center gap-1">
                 <i data-lucide="monitor" class="w-3 h-3"></i> IP: ${ticketData.suspicious_activity.ip_address}
            </div>
        `;
    }

    // Right Panel: AI Copilot
    document.getElementById('confidence-score').textContent = ticketData.ai_analysis.confidence_score;
    document.getElementById('flag-reason').textContent = ticketData.ai_analysis.flag_reason;

    // Render Key Factors List
    const factorsList = document.getElementById('key-factors-list');
    factorsList.innerHTML = ''; // Clear existing

    ticketData.ai_analysis.key_factors.forEach((factor, index) => {
        const li = document.createElement('li');
        li.className = 'flex items-start gap-3 bg-slate-800/40 p-3 rounded-lg border border-slate-700/50';

        li.innerHTML = `
            <div class="shrink-0 w-6 h-6 rounded-full bg-slate-800 border border-slate-600 flex items-center justify-center text-xs font-medium text-slate-300">
                ${index + 1}
            </div>
            <p class="text-sm text-slate-300 pt-0.5 leading-snug">
                ${factor}
            </p>
        `;
        factorsList.appendChild(li);
    });
}

function setupGuardrail() {
    const checkbox = document.getElementById('review-guardrail');
    const btnUnblock = document.getElementById('btn-unblock');
    const btnEscalate = document.getElementById('btn-escalate');

    // Override Context Elements
    const primaryActions = document.getElementById('primary-actions-container');
    const overrideForm = document.getElementById('override-reason-container');
    const btnCancelOverride = document.getElementById('btn-cancel-override');
    const btnSubmitOverride = document.getElementById('btn-submit-override');
    const overrideSelect = document.getElementById('override-reason-select');

    // Make sure they start disabled
    btnUnblock.disabled = true;
    btnEscalate.disabled = true;
    checkbox.checked = false;

    checkbox.addEventListener('change', (e) => {
        const isChecked = e.target.checked;

        // Toggle disabled state
        btnUnblock.disabled = !isChecked;
        btnEscalate.disabled = !isChecked;
    });

    // 1. Initial "Unblock" click triggers the feedback form
    btnUnblock.addEventListener('click', () => {
        primaryActions.classList.add('hidden');
        overrideForm.classList.remove('hidden');
    });

    // 2. Cancel goes back to primary buttons
    btnCancelOverride.addEventListener('click', () => {
        overrideForm.classList.add('hidden');
        primaryActions.classList.remove('hidden');
        overrideSelect.value = ""; // reset
        btnSubmitOverride.disabled = true;
    });

    // 3. Enable submit only when reason selected
    overrideSelect.addEventListener('change', (e) => {
        btnSubmitOverride.disabled = e.target.value === "";
    });

    // 4. Final Submission of override
    btnSubmitOverride.addEventListener('click', () => {
        const reason = overrideSelect.options[overrideSelect.selectedIndex].text;
        alert(`Action: Unblocking Account.\nOverride Reason: ${reason}\nFeedback loop data saved for AI model retraining.`);
        // Reset state
        overrideForm.classList.add('hidden');
        primaryActions.classList.remove('hidden');
        checkbox.checked = false;
        btnUnblock.disabled = true;
        btnEscalate.disabled = true;
        overrideSelect.value = "";
        btnSubmitOverride.disabled = true;
    });

    btnEscalate.addEventListener('click', () => {
        alert('Action: Keeping Account Blocked & Escalating to L2 Support.\nLog recorded for auditing.');
        checkbox.checked = false;
        btnUnblock.disabled = true;
        btnEscalate.disabled = true;
    });
}
