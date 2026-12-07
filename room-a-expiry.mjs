// Local presentation clock only: expiry never deletes or writes server records.
export function createSandFeedClock({
    getFeed, formatTimeLeft, onEmpty,
    isPaused = () => false, now = () => Date.now(),
    schedule = (callback, delay) => setTimeout(callback, delay),
    cancel = timer => clearTimeout(timer)
}) {
    let timer = null;
    function stop() {
        if (timer !== null) cancel(timer);
        timer = null;
    }
    function refresh() {
        stop();
        if (isPaused()) return;
        const feed = getFeed();
        if (!feed) return;
        const time = now();
        let next = Infinity;
        for (const card of feed.querySelectorAll('.sand-msg')) {
            const remaining = Number(card.dataset.expires) - time;
            if (!Number.isFinite(remaining) || remaining <= 0) {
                card.remove();
                continue;
            }
            next = Math.min(next, remaining, 1000);
            const label = card.querySelector('.sand-time-left');
            const text = formatTimeLeft(Math.floor(remaining / 1000));
            if (label && label.textContent !== text) label.textContent = text;
            const fill = card.querySelector('.sand-timer-fill');
            const lifespan = Number(card.dataset.lifespan);
            if (fill && Number.isFinite(lifespan) && lifespan > 0) {
                fill.style.width = Math.max(0, Math.min(100, remaining / lifespan * 100)) + '%';
            }
        }
        if (!feed.querySelector('.sand-msg')) onEmpty();
        if (Number.isFinite(next)) timer = schedule(refresh, next);
    }
    return Object.freeze({ refresh, stop });
}
