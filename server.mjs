import { createServer } from 'node:http';

const products = [
    { id: 1, name: '키보드' },
    { id: 2, name: '마우스' },
];

const token = 'demo-token';

createServer(async (req, res) => {
    function send(status, data) {
        res.writeHead(status, {
            'Content-Type': 'application/json; charset=utf-8',
        });

        res.end(JSON.stringify(data));
    }

    const route = req.method + ' ' + req.url;

    if (route === 'GET /products') {
        return send(200, products);
    }

    try {
        let raw = '';

        for await (const chunk of req) {
            raw += chunk;
        }

        const body = JSON.parse(raw || '{}');

        // 로그인
        if (route === 'POST /login') {
            if (body.username !== 'demo' || body.password !== 'demo') {
                return send(401, {
                    error: 'Invalid credentials',
                });
            }

            return send(200, {
                accessToken: token,
            });
        }

        // 인증 확인
        if (req.headers.authorization !== 'Bearer ' + token) {
            return send(401, {
                error: 'Invalid token',
            });
        }

        // 상품 상세 조회
        const product = products.find(
            p => route === 'GET /products/' + p.id
        );

        if (product) {
            return send(200, product);
        }

        // 장바구니 추가
        if (
            route === 'POST /cart' &&
            products.some(p => p.id === body.productId)
        ) {
            return send(201, {
                productId: body.productId,
                quantity: 1,
            });
        }

        return send(404, {
            error: 'Not found',
        });

    } catch {
        send(400, {
            error: 'Invalid request',
        });
    }
}).listen(8080, '127.0.0.1', () => {
    console.log('http://127.0.0.1:8080');
});