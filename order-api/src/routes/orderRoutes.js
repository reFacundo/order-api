const express = require("express");
const router = express.Router();
const controller = require("../controllers/orderController");

// Criar
router.post("/", controller.createOrder);

// Buscar por ID
router.get("/:id", controller.getOrder);

// Listar todos
router.get("/list/all", controller.listOrders);

// Atualizar
router.put("/:id", controller.updateOrder);

// Deletar
router.delete("/:id", controller.deleteOrder);

module.exports = router;
