import { sleep } from 'k6';
import shopping from './02-shopping.js';

export const options = {
    stages: [
        { duration: '10s', target: 10 },
        { duration: '20s', target: 10 },
        { duration: '10s', target: 0 },
    ],

    thresholds: {
        http_req_duration: ['p(95)<500'],
        http_req_failed: ['rate<0.01'],
        checks: ['rate==1'],
    },
};

export default function () {
    shopping();

    sleep(1);
}