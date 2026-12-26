import { check, sleep } from 'k6';

import {
    login,
    listProducts,
    getProduct,
    addToCart,
} from './api.js';

export const options = {
    vus: 1,
    iterations: 1,
};

function readJSON(response) {
    try {
        return response.json();
    } catch {
        return null;
    }
}

export default function shopping() {
    // 1. 로그인
    const auth = login();

    const token = readJSON(auth)?.accessToken;

    if (!check(auth, {
        '로그인 성공': (res) =>
            res.status === 200 &&
            typeof token === 'string' &&
            token.length > 0,
    })) {
        return;
    }

    const headers = {
        Authorization: 'Bearer ' + token,
    };

    // 2. 상품 목록 조회
    const list = listProducts();

    const id = readJSON(list)?.[0]?.id;

    if (!check(list, {
        '첫 상품 확인': (res) =>
            res.status === 200 &&
            Number.isInteger(id),
    })) {
        return;
    }

    sleep(1);

    // 3. 상품 상세 조회
    const detail = getProduct(id, headers);

    if (!check(detail, {
        '상세 상품 일치': (res) =>
            res.status === 200 &&
            readJSON(res)?.id === id,
    })) {
        return;
    }

    sleep(1);

    // 4. 장바구니 추가
    const cart = addToCart(id, headers);

    check(cart, {
        '장바구니 상품 일치': (res) =>
            res.status === 201 &&
            readJSON(res)?.productId === id,
    });
}