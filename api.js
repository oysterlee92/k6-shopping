import http from 'k6/http';

const base = 'http://127.0.0.1:8080';

export function listProducts() {
    return http.get(base + '/products');
}

function postJSON(path, data, headers = {}) {
    return http.post(base + path, JSON.stringify(data), {
        headers: {
            'Content-Type': 'application/json',
            ...headers,
        },
    });
}

export function login() {
    return postJSON('/login', {
        username: 'demo',
        password: 'demo',
    });
}

export function getProduct(id, headers) {
    return http.get(base + '/products/' + id, {
        headers,
    });
}

export function addToCart(id, headers) {
    return postJSON('/cart', {
        productId: id,
    }, headers);
}