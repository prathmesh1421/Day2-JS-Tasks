function pageViewTracker() {
    let views = 0; // Private variable

    return {
        increment: function() {
            views++;
        },
        getViews: function() {
            return views;
        }
    };
}

const tracker = pageViewTracker();
tracker.increment();
tracker.increment();

console.log(tracker.getViews()); // 2
console.log(tracker.views);      // undefined (Private!)