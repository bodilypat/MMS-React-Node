/* Service Layer contains */

class BaseService {
  constructor(model) {
    if (!model) {
      throw new Error('A Mongoose model is required');
    }

    this.model = model;
  }

  async create(data) {
    return this.model.create(data);
  }

  async findAll(filter = {}, options = {}) {
    const {
      page,
      limit,
      sort = { createdAt: -1 },
      populate,
      select,
      lean = false,
    } = options;

    let query = this.model.find(filter).sort(sort);

    if (page !== undefined && limit !== undefined) {
      const pageNumber = Number(page);
      const limitNumber = Number(limit);

      if (!Number.isInteger(pageNumber) || pageNumber < 1) {
        throw new Error('page must be a positive integer');
      }

      if (!Number.isInteger(limitNumber) || limitNumber < 1) {
        throw new Error('limit must be a positive integer');
      }

      query = query
        .skip((pageNumber - 1) * limitNumber)
        .limit(limitNumber);
    }

    if (select) {
      query = query.select(select);
    }

    if (populate) {
      query = query.populate(populate);
    }

    if (lean) {
      query = query.lean();
    }

    return query;
  }

  async findById(id, populate, options = {}) {
    let query = this.model.findById(id, options.select);

    if (populate) {
      query = query.populate(populate);
    }

    if (options.lean) {
      query = query.lean();
    }

    return query;
  }

  async findOne(filter = {}, populate, options = {}) {
    let query = this.model.findOne(filter, options.select);

    if (populate) {
      query = query.populate(populate);
    }

    if (options.lean) {
      query = query.lean();
    }

    return query;
  }

  async updateById(id, data, options = {}) {
    return this.model.findByIdAndUpdate(
      id,
      data,
      { new: true, runValidators: true, ...options }
    );
  }

  async updateOne(filter, data, options = {}) {
    return this.model.findOneAndUpdate(
      filter,
      data,
      { new: true, runValidators: true, ...options }
    );
  }

  async deleteById(id) {
    return this.model.findByIdAndDelete(id);
  }

  async deleteOne(filter) {
    return this.model.findOneAndDelete(filter);
  }

  async count(filter = {}) {
    return this.model.countDocuments(filter);
  }

  async exists(filter) {
    return this.model.exists(filter);
  }
}

export default BaseService;