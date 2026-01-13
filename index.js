import { PrismaClient } from "@prisma/client";
import express from "express";
import cors from "cors";

const prisma = new PrismaClient();
const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/products", async (req, res) => {
  try {
    const {
      search = "",
      page = 1,
      pageSize = 5,
      sort = "name",
      order = "asc"
    } = req.query;

    const pageNumber = Number(page);
    const size = Number(pageSize);
    const skip = (pageNumber - 1) * size;

    const where = {
      isActive: true,
      OR: [
        { name: { contains: search, mode: "insensitive" } },
        { sku: { contains: search, mode: "insensitive" } },
        !isNaN(Number(search)) ? { price: Number(search) } : undefined
      ].filter(Boolean)
    };

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        skip,
        take: size,
        orderBy: { [sort]: order }
      }),
      prisma.product.count({ where })
    ]);

    res.json({
      data: products,
      meta: { page: pageNumber, pageSize: size, total }
    });
  } catch (error) {
    res.status(500).json({ message: "Error al obtener productos" });
  }
});

app.post("/api/orders", async (req, res) => {
  const { items } = req.body;

  if (!items || items.length === 0) {
    return res.status(400).json({ message: "Items requeridos" });
  }

  try {
    const order = await prisma.$transaction(async (tx) => {
      let subtotal = 0;

      const orderItems = [];

      for (const item of items) {
        const product = await tx.product.findUnique({
          where: { id: item.productId }
        });

        if (!product || !product.isActive) {
          throw new Error("Producto inválido");
        }

        if (product.stock < item.qty) {
          throw new Error("Stock insuficiente");
        }

        await tx.product.update({
          where: { id: product.id },
          data: { stock: { decrement: item.qty } }
        });

        const lineTotal = product.price * item.qty;
        subtotal += lineTotal;

        orderItems.push({
          productId: product.id,
          qty: item.qty,
          unitPrice: product.price,
          lineTotal
        });
      }

      const tax = subtotal * 0.19;
      const total = subtotal + tax;

      return tx.order.create({
        data: {
          subtotal,
          tax,
          total,
          items: { create: orderItems }
        },
        include: { items: true }
      });
    });

    res.status(201).json(order);
  } catch (error) {
    const message =
      error.message === "Stock insuficiente"
        ? "Stock insuficiente"
        : "Error al crear orden";

    res.status(error.message === "Stock insuficiente" ? 409 : 400).json({
      message
    });
  }
});

const port = 4000;
app.listen(port, () => {
  console.log(`API corriendo en http://localhost:${port}`);
});
