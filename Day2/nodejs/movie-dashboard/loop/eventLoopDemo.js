export function runEventLoopDemo() {
    setTimeout(() => console.log("4. seut callback executed(Timers Phase)"), 0);
    setTimeout(()=> console.log("5. setTimeout with 100ms executed(Timers Phase)"), 100);
    }