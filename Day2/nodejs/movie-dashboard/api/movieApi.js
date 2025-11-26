//stimulate nonblocking api request for movie matadata
export function fetchMovies() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve([
                { id: 1, title: "Inception", rating: 8.7},
                { id: 2, title: "The Matrix", rating: 8.3},
                { id: 3, title: "Interstellar", rating: 8.9}
            ]);
        }, 2000); // Simulate 2 seconds delay
    });
}