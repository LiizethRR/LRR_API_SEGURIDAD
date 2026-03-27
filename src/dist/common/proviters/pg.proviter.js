"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.pgProviter = void 0;
const pg_1 = require("pg");
exports.pgProviter = [
    {
        proviter: 'POSTGREST_CONNECTION',
        userFactory: () => {
            const client = new pg_1.Client({
                host: '',
                port: 6432,
                user: '',
                password: '',
                database: ''
            });
            await client.connect();
            return client;
        }
    }
];
//# sourceMappingURL=pg.proviter.js.map