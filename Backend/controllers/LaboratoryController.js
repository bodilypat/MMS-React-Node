/* Handle HTTP request */

const loadModel = (names) => {
  for (const name of names) {
    try {
      return require(`../models/${name}`);
    } catch (error) {
      if (error.code !== 'MODULE_NOT_FOUND') throw error;
    }
  }
  return null;
};

const LaboratoryTest =
  loadModel(['LaboratoryTest', 'LabTest', 'laboratoryTest']) ||
  loadModel(['Test']);

const LaboratoryOrder =
  loadModel(['LaboratoryOrder', 'LabOrder', 'laboratoryOrder']) ||
  loadModel(['Order']);

const findAll = async (model) => {
  if (!model) throw new Error('Model is not configured');
  if (typeof model.find === 'function') return model.find();
  if (typeof model.findAll === 'function') return model.findAll();
  throw new Error('Model does not support find operations');
};

const findById = async (model, id) => {
  if (typeof model.findById === 'function') return model.findById(id);
  if (typeof model.findOne === 'function') return model.findOne({ _id: id });
  if (typeof model.findPk === 'function') return model.findPk(id);
  throw new Error('Model does not support find-by-id operations');
};

exports.tests = async (req, res) => {
  try {
    const tests = await findAll(LaboratoryTest);
    return res.status(200).json(tests);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

exports.orders = async (req, res) => {
  try {
    const orders = await findAll(LaboratoryOrder);
    return res.status(200).json(orders);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

exports.showOrder = async (req, res) => {
  try {
    const order = await findById(LaboratoryOrder, req.params.id);
    if (!order) return res.status(404).json({ message: 'Laboratory order not found' });
    return res.status(200).json(order);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

exports.submitResults = async (req, res) => {
  try {
    if (!LaboratoryOrder) throw new Error('Model is not configured');

    const update = {
      results: req.body.results,
      status: 'completed'
    };

    let order;
    if (typeof LaboratoryOrder.findByIdAndUpdate === 'function') {
      order = await LaboratoryOrder.findByIdAndUpdate(
        req.params.id,
        update,
        { new: true, runValidators: true }
      );
    } else {
      order = await findById(LaboratoryOrder, req.params.id);
      if (!order) return res.status(404).json({ message: 'Laboratory order not found' });

      if (typeof order.update === 'function') {
        order = await order.update(update);
      } else {
        Object.assign(order, update);
        if (typeof order.save === 'function') order = await order.save();
      }
    }

    if (!order) return res.status(404).json({ message: 'Laboratory order not found' });
    return res.status(200).json(order);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
