let count = 0;
const MAX_CLICKS = 3;
const btn = document.getElementById('actionBtn');
const status = document.getElementById('status');

function performAction() {
    count++;
    const remaining = Math.max(0, MAX_CLICKS - count);

    btn.classList.add('tap');
    setTimeout(() => btn.classList.remove('tap'), 160);

    status.classList.remove('limit');
    status.classList.add('success');
    status.textContent = `Action completed: ${count}/${MAX_CLICKS}. Remaining attempts: ${remaining}.`;

    if (count >= MAX_CLICKS) {
        btn.disabled = true;
        status.classList.remove('success');
        status.classList.add('limit');
        status.textContent = 'Limit reached (3/3). Button disabled to show clear constraint feedback.';
    }
}