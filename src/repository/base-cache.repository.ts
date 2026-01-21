import { Model, Document, FilterQuery } from 'mongoose';
import { Cache } from 'cache-manager';
import { HttpException, HttpStatus } from '@nestjs/common';

export abstract class BaseCacheRepository<T extends Document> {
	protected cacheKey: string;

	protected constructor(
		protected readonly model: Model<T>,
		protected readonly cacheManager: Cache,
	) {
		this.cacheKey = this.model.modelName.toLowerCase();
	}

	async findAllWithCache() {
		const cachedItems = await this.cacheManager.get<T[]>(`${this.cacheKey}-all`);
		if (cachedItems) return cachedItems;

		const items = await this.model.find().lean().exec();
		await this.cacheManager.set(`${this.cacheKey}-all`, items);

		return items;
	}

	async findByIdFromCache(id: string) {
		const allItems = await this.findAllWithCache();
		const cacheItem = allItems.find((item) => item.id === id);
		if (cacheItem) return cacheItem;

		const item = await this.model.findById(id).lean().exec();
		if (!item) throw new HttpException(`No such item with this id: ${id}`, HttpStatus.NOT_FOUND);
		return item;
	}

	async findByIdWithCache(id: string) {
		const cachedItem = await this.cacheManager.get<T>(`${this.cacheKey}-${id}`);
		if (cachedItem) return cachedItem;

		const item = await this.model.findById(id).lean().exec();
		if (!item) throw new HttpException(`No such item with this id: ${id}`, HttpStatus.NOT_FOUND);
		await this.cacheManager.set(`${this.cacheKey}-${id}`, item);
		return item;
	}

	async findByAttributeWithCache(attribute: any, value: any) {
		const cachedItem = await this.cacheManager.get<T>(`${this.cacheKey}-${value}`);
		if (cachedItem) return cachedItem;

		const item = await this.model
			.findOne({ [attribute]: value })
			.lean()
			.exec();
		if (!item) throw new HttpException(`No such item by this value: ${value}`, HttpStatus.NOT_FOUND);
		await this.cacheManager.set(`${this.cacheKey}-${value}`, item);
		return item;
	}
}
