import express from "express";
import cors from "cors";
import { salesRouter } from "./routes/sales";
import { errorHandler, notFound } from "./middleware/error";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => res.json({ ok: true }));

app.use("/api/ventas", salesRouter);

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT ? Number(process.env.PORT) : 4000;
app.listen(PORT, () => {
  console.log(`✅ API running on http://localhost:${PORT}`);
});
