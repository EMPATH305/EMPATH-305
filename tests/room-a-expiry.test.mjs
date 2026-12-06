import test from 'node:test';
import assert from 'node:assert/strict';
import { createSandFeedClock } from '../room-a-expiry.mjs';

function fixture() {
    let time = 1000, paused = false, emptyCalls = 0, serial = 0;
    const pending = new Map(), cards = [];
    const feed = {
        querySelectorAll: () => cards,
        querySelector: () => cards[0] || null
    };
    const clock = createSandFeedClock({
        getFeed: () => feed, now: () => time, isPaused: () => paused,
        formatTimeLeft: seconds => `${seconds} seconds`, onEmpty: () => emptyCalls++,
        schedule: (callback, delay) => { const id = ++serial; pending.set(id, { callback, delay }); return id; },
        cancel: id => pending.delete(id)
    });
    function add(expires, lifespan = 60000) {
        const label = { textContent: '' }, fill = { style: {} };
        const card = {
            dataset: { expires, lifespan }, label, fill,
            querySelector: selector => selector === '.sand-time-left' ? label : fill,
            remove: () => cards.splice(cards.indexOf(card), 1)
        };
        cards.push(card); return card;
    }
    // DOM querySelectorAll is a snapshot, not the mutable array.
    feed.querySelectorAll = () => [...cards];
    return { clock, add, cards, pending,
        setTime: value => time = value, pause: value => paused = value,
        get emptyCalls() { return emptyCalls; }
    };
}

test('sand clock updates progress and expires without another snapshot', () => {
    const f = fixture(), card = f.add(61000);
    f.clock.refresh();
    assert.equal(card.label.textContent, '60 seconds');
    assert.equal(card.fill.style.width, '100%');
    f.setTime(31000); f.clock.refresh();
    assert.equal(card.label.textContent, '30 seconds');
    assert.equal(card.fill.style.width, '50%');
    assert.equal(f.pending.size, 1);
    f.setTime(61000); f.clock.refresh();
    assert.equal(f.cards.length, 0);
    assert.equal(f.emptyCalls, 1);
    assert.equal(f.pending.size, 0);
});

test('sand clock has one timer, stops while suspended, and catches up on resume', () => {
    const f = fixture(); f.add(1500);
    f.clock.refresh(); f.clock.refresh();
    assert.equal(f.pending.size, 1);
    assert.equal([...f.pending.values()][0].delay, 500);
    f.pause(true); f.clock.stop(); f.setTime(10000); f.clock.refresh();
    assert.equal(f.pending.size, 0); assert.equal(f.cards.length, 1);
    f.pause(false); f.clock.refresh();
    assert.equal(f.cards.length, 0); assert.equal(f.pending.size, 0);
});

test('sand clock removes all expired or invalid dates and clamps future progress', () => {
    const f = fixture(); f.add(0); f.add('invalid'); const live = f.add(121000, 60000);
    f.clock.refresh();
    assert.equal(f.cards.length, 1); assert.equal(live.fill.style.width, '100%');
    assert.equal(f.emptyCalls, 0);
});
