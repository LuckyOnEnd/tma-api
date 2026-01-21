"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BaseCacheRepository = void 0;
const common_1 = require("@nestjs/common");
class BaseCacheRepository {
    constructor(model, cacheManager) {
        this.model = model;
        this.cacheManager = cacheManager;
        this.cacheKey = this.model.modelName.toLowerCase();
    }
    async findAllWithCache() {
        const cachedItems = await this.cacheManager.get(`${this.cacheKey}-all`);
        if (cachedItems)
            return cachedItems;
        const items = await this.model.find().lean().exec();
        await this.cacheManager.set(`${this.cacheKey}-all`, items);
        return items;
    }
    async findByIdFromCache(id) {
        const allItems = await this.findAllWithCache();
        const cacheItem = allItems.find((item) => item.id === id);
        if (cacheItem)
            return cacheItem;
        const item = await this.model.findById(id).lean().exec();
        if (!item)
            throw new common_1.HttpException(`No such item with this id: ${id}`, common_1.HttpStatus.NOT_FOUND);
        return item;
    }
    async findByIdWithCache(id) {
        const cachedItem = await this.cacheManager.get(`${this.cacheKey}-${id}`);
        if (cachedItem)
            return cachedItem;
        const item = await this.model.findById(id).lean().exec();
        if (!item)
            throw new common_1.HttpException(`No such item with this id: ${id}`, common_1.HttpStatus.NOT_FOUND);
        await this.cacheManager.set(`${this.cacheKey}-${id}`, item);
        return item;
    }
    async findByAttributeWithCache(attribute, value) {
        const cachedItem = await this.cacheManager.get(`${this.cacheKey}-${value}`);
        if (cachedItem)
            return cachedItem;
        const item = await this.model
            .findOne({ [attribute]: value })
            .lean()
            .exec();
        if (!item)
            throw new common_1.HttpException(`No such item by this value: ${value}`, common_1.HttpStatus.NOT_FOUND);
        await this.cacheManager.set(`${this.cacheKey}-${value}`, item);
        return item;
    }
}
exports.BaseCacheRepository = BaseCacheRepository;
//# sourceMappingURL=base-cache.repository.js.map