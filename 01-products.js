import { sleep } from 'k6';
import { listProducts } from './api.js';

export const options = {
    vus: 10,
    duration: '30s',
};

export default function () {
    listProducts();

    sleep(1);
}