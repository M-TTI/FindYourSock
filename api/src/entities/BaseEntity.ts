export abstract class BaseEntity {
    constructor(base?: any) {
        if (base) {
            Object.assign(this, base);
        }
    }
}