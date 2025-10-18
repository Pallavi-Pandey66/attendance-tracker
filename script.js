let attendance = {};

// Initialize attendance for 81 students
for (let i = 1; i <= 81; i++) {
    attendance[i] = false;
}

// Create floating particles
function createParticles() {
    const container = document.getElementById('particles');
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 20 + 's';
        particle.style.animationDuration = (15 + Math.random() * 10) + 's';
        container.appendChild(particle);
    }
}

function initializeGrid() {
    const grid = document.getElementById('attendanceGrid');
    grid.innerHTML = '';
    
    for (let i = 1; i <= 81; i++) {
        const btn = document.createElement('button');
        btn.className = 'attendance-btn';
        btn.style.animationDelay = `${(i * 0.015)}s`;
        btn.onclick = () => toggleAttendance(i);
        btn.innerHTML = `
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <circle cx="12" cy="12" r="10"/>
            </svg>
            <span>${String(i).padStart(2, '0')}</span>
        `;
        grid.appendChild(btn);
    }
    updateStats();
}

function toggleAttendance(rollNo) {
    attendance[rollNo] = !attendance[rollNo];
    updateUI();
}

function markAll(status) {
    for (let i = 1; i <= 81; i++) {
        attendance[i] = status;
    }
    updateUI();
}

function updateUI() {
    const buttons = document.querySelectorAll('.attendance-btn');
    buttons.forEach((btn, index) => {
        const rollNo = index + 1;
        if (attendance[rollNo]) {
            btn.classList.add('present');
            btn.innerHTML = `
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                    <polyline points="22 4 12 14.01 9 11.01"/>
                </svg>
                <span>${String(rollNo).padStart(2, '0')}</span>
            `;
        } else {
            btn.classList.remove('present');
            btn.innerHTML = `
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <circle cx="12" cy="12" r="10"/>
                </svg>
                <span>${String(rollNo).padStart(2, '0')}</span>
            `;
        }
    });
    updateStats();
}

function updateStats() {
    const present = Object.values(attendance).filter(Boolean).length;
    const absent = 81 - present;
    const percentage = ((present / 81) * 100).toFixed(1);

    document.getElementById('presentCount').textContent = present;
    document.getElementById('absentCount').textContent = absent;
    document.getElementById('percentageRate').textContent = percentage + '%';
}

function generateAttendanceText() {
    const presentList = Object.keys(attendance)
        .filter(roll => attendance[roll])
        .sort((a, b) => Number(a) - Number(b));
    
    const absentList = Object.keys(attendance)
        .filter(roll => !attendance[roll])
        .sort((a, b) => Number(a) - Number(b));

    const present = presentList.length;
    const absent = absentList.length;
    const percentage = ((present / 81) * 100).toFixed(1);

    return `📊 BCA (AI & DS) - Section C
Date: ${new Date().toLocaleDateString('en-IN')}

✅ Present (${present}): ${presentList.join(', ') || 'None'}

❌ Absent (${absent}): ${absentList.join(', ') || 'None'}

Attendance: ${percentage}%`;
}

function showModal() {
    document.getElementById('shareModal').classList.add('active');
}

function hideModal(event) {
    if (!event || event.target.id === 'shareModal') {
        document.getElementById('shareModal').classList.remove('active');
    }
}

function shareViaWhatsApp() {
    const text = encodeURIComponent(generateAttendanceText());
    window.open(`https://wa.me/?text=${text}`, '_blank');
}

function copyToClipboard() {
    navigator.clipboard.writeText(generateAttendanceText()).then(() => {
        const btn = event.target.closest('.btn') || event.target.closest('.modal-btn');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<span>✅ COPIED!</span>';
        btn.style.background = 'rgba(78,205,196,0.3)';
        btn.style.borderColor = 'rgba(78,205,196,0.5)';
        
        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.background = '';
            btn.style.borderColor = '';
        }, 2000);
        
        // Close modal if open
        const modal = document.getElementById('shareModal');
        if (modal.classList.contains('active')) {
            setTimeout(() => hideModal(), 1500);
        }
    });
}

// Initialize on load
createParticles();
initializeGrid();