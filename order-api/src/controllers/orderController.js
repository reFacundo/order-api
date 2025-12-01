const Order = require("../models/Order");

/**
 * Mapear os dados recebidos para o formato salvo no banco
 */
function mapOrderData(data) {
  return {
    orderId: data.numeroPedido,
    value: data.valorTotal,
    creationDate: new Date(data.dataCriacao),
    items: data.items.map((item) => ({
      productId: Number(item.idItem),
      quantity: item.quantidadeItem,
      price: item.valorItem,
    })),
  };
}

/**
 * Criar um pedido
 */
exports.createOrder = async (req, res) => {
  try {
    const mapped = mapOrderData(req.body);
    const order = await Order.create(mapped);

    return res.status(201).json(order);
  } catch (err) {
    return res
      .status(500)
      .json({ error: "Erro ao criar pedido", details: err });
  }
};

/**
 * Obter por ID
 */
exports.getOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const order = await Order.findOne({ orderId: id });

    if (!order) {
      return res.status(404).json({ error: "Pedido não encontrado" });
    }

    return res.json(order);
  } catch (err) {
    return res.status(500).json({ error: "Erro ao buscar pedido" });
  }
};

/**
 * Listar todos
 */
exports.listOrders = async (_req, res) => {
  try {
    const orders = await Order.find();
    return res.json(orders);
  } catch (err) {
    return res.status(500).json({ error: "Erro ao listar pedidos" });
  }
};

/**
 * Atualizar
 */
exports.updateOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const mapped = mapOrderData(req.body);

    const updated = await Order.findOneAndUpdate({ orderId: id }, mapped, {
      new: true,
    });

    if (!updated) {
      return res.status(404).json({ error: "Pedido não encontrado" });
    }

    return res.json(updated);
  } catch (err) {
    return res.status(500).json({ error: "Erro ao atualizar pedido" });
  }
};

/**
 * Deletar
 */
exports.deleteOrder = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await Order.findOneAndDelete({ orderId: id });

    if (!deleted) {
      return res.status(404).json({ error: "Pedido não encontrado" });
    }

    return res.json({ message: "Pedido deletado com sucesso" });
  } catch (err) {
    return res.status(500).json({ error: "Erro ao deletar pedido" });
  }
};
