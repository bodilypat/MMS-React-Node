/*
 * Inventory business logic: stock levels and auditable stock movements.
 * Models and the Sequelize instance are injected to keep this service
 * independent of the application's model-loading conventions.
 */

const MOVEMENT_TYPES = Object.freeze({
    IN: 'IN',
    OUT: 'OUT',
    ADJUSTMENT: 'ADJUSTMENT',
});

function positiveQuantity(value, name = 'quantity') {
    const quantity = Number(value);
    if (!Number.isFinite(quantity) || quantity <= 0) {
        throw new Error(`${name} must be a positive number`);
    }
    return quantity;
}

function validProductId(productId) {
    if (productId === undefined || productId === null || productId === '') {
        throw new Error('productId is required');
    }
}

function createInventoryService({ Inventory, StockMovement, sequelize }) {
    if (!Inventory || !StockMovement || !sequelize) {
        throw new Error('Inventory, StockMovement, and sequelize are required');
    }

    async function findOrCreateInventory(productId, transaction) {
        let inventory = await Inventory.findOne({
            where: { productId },
            transaction,
            lock: transaction.LOCK && transaction.LOCK.UPDATE,
        });

        if (!inventory) {
            inventory = await Inventory.create(
                { productId, stockQuantity: 0 },
                { transaction },
            );
        }

        return inventory;
    }

    async function applyMovement({ productId, type, quantity, reason, referenceId, userId }) {
        validProductId(productId);
        if (!Object.values(MOVEMENT_TYPES).includes(type)) {
            throw new Error('type must be IN, OUT, or ADJUSTMENT');
        }
        const amount = positiveQuantity(quantity);

        return sequelize.transaction(async (transaction) => {
            const inventory = await findOrCreateInventory(productId, transaction);
            const previousStock = Number(inventory.stockQuantity) || 0;
            const newStock = type === MOVEMENT_TYPES.IN
                ? previousStock + amount
                : previousStock - amount;

            if (newStock < 0) {
                throw new Error('Insufficient stock');
            }

            await inventory.update({ stockQuantity: newStock }, { transaction });
            const movement = await StockMovement.create({
                productId,
                type,
                quantity: amount,
                previousStock,
                newStock,
                reason: reason || null,
                referenceId: referenceId || null,
                userId: userId || null,
            }, { transaction });

            return { inventory, movement };
        });
    }

    return {
        MOVEMENT_TYPES,

        async getStock(productId) {
            validProductId(productId);
            return Inventory.findOne({ where: { productId } });
        },

        async getMovements(productId, options = {}) {
            validProductId(productId);
            return StockMovement.findAll({
                where: { productId },
                order: [['createdAt', 'DESC']],
                ...(options.limit ? { limit: options.limit } : {}),
            });
        },

        receiveStock(details) {
            return applyMovement({ ...details, type: MOVEMENT_TYPES.IN });
        },

        issueStock(details) {
            return applyMovement({ ...details, type: MOVEMENT_TYPES.OUT });
        },

        async setStock({ productId, quantity, reason, referenceId, userId }) {
            validProductId(productId);
            const targetStock = Number(quantity);
            if (!Number.isFinite(targetStock) || targetStock < 0) {
                throw new Error('quantity must be a non-negative number');
            }

            return sequelize.transaction(async (transaction) => {
                const inventory = await findOrCreateInventory(productId, transaction);
                const previousStock = Number(inventory.stockQuantity) || 0;
                const difference = Math.abs(targetStock - previousStock);
                await inventory.update({ stockQuantity: targetStock }, { transaction });

                let movement = null;
                if (difference > 0) {
                    movement = await StockMovement.create({
                        productId,
                        type: MOVEMENT_TYPES.ADJUSTMENT,
                        quantity: difference,
                        previousStock,
                        newStock: targetStock,
                        reason: reason || null,
                        referenceId: referenceId || null,
                        userId: userId || null,
                    }, { transaction });
                }

                return { inventory, movement };
            });
        },

        async getLowStock(threshold) {
            const where = {};
            if (threshold !== undefined) {
                const minimum = Number(threshold);
                if (!Number.isFinite(minimum) || minimum < 0) {
                    throw new Error('threshold must be a non-negative number');
                }
                where.stockQuantity = { [sequelize.Sequelize.Op.lte]: minimum };
            }
            return Inventory.findAll({ where, order: [['stockQuantity', 'ASC']] });
        },
    };
}

module.exports = { createInventoryService, MOVEMENT_TYPES };
