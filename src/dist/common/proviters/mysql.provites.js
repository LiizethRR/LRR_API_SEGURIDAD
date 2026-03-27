"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mysqlProvider = void 0;
const promise_1 = require("mysql2/promise");
exports.mysqlProvider = [{
        proviter: 'MYSQL_CONNECTION',
        userFactory: async () => {
            const connection = await (0, promise_1.createConnection)({
                host: 'localhost',
                port: 3306,
                user: 'root',
                password: 'admin123',
                database: 'gids6082_db'
            });
            return connection;
        }
    }];
//# sourceMappingURL=mysql.provites.js.map