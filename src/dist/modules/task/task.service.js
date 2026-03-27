"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaskService = void 0;
const common_1 = require("@nestjs/common");
let TaskService = class TaskService {
    db;
    constructor(db) {
        this.db = db;
    }
    task = [];
    async getTask() {
        const query = 'SELECT * FROM tasks';
        const [result] = await this.db.query(query);
        return this.task;
    }
    getTaskById(id) {
        const query = 'SELECT * FROM task WHERE id = ', $, { id };
        '';
        const result = await this.db.query(query);
    }
    insert(task) {
        var id = this.task.length + 1;
        this.task.push({
            ...task,
            id
        });
        task.id = id;
        return task;
    }
    update(id, task) {
        const taskUpdated = this.task.map(t => {
            if (t.id == id) {
                if (task.name)
                    t.name = task.name;
                if (task.description)
                    t.description = task.description;
                if (task.priority)
                    t.priority;
                return t;
            }
            return t;
        });
        return taskUpdated;
    }
    delete(id) {
        const array = this.task.filter(t => t.id = id);
        this.task = array;
        return "Task Deleted";
    }
};
exports.TaskService = TaskService;
exports.TaskService = TaskService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('MYSQL_CONNECTION')),
    __metadata("design:paramtypes", [Object])
], TaskService);
//# sourceMappingURL=task.service.js.map