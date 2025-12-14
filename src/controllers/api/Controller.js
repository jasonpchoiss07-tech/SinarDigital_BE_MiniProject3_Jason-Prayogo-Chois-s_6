import prisma from "../../utils/prismaClient.js";
import { success, error } from "../../utils/response.js";

export const getAll = async (req, res) => {
  try {
    const data = await prisma.product.findMany();
    return success(res, "Berhasil mengambil semua produk", data);
  } catch (err) {
    return error(res, "Gagal mengambil produk");
  }
};

export const getById = async (req, res) => {
  try {
    const data = await prisma.product.findUnique({
      where: { id: Number(req.params.id) }
    });

    if (!data) return error(res, "Produk tidak ditemukan", 404);
    return success(res, "Berhasil mengambil produk", data);
  } catch (err) {
    return error(res, "Gagal mengambil produk");
  }
};

export const create = async (req, res) => {
  try {
    const data = await prisma.product.create({
      data: req.body
    });

    return success(res, "Produk berhasil dibuat", data);
  } catch (err) {
    return error(res, "Gagal membuat produk");
  }
};

export const update = async (req, res) => {
  try {
    const data = await prisma.product.update({
      where: { id: Number(req.params.id) },
      data: req.body
    });

    return success(res, "Produk berhasil diupdate", data);
  } catch (err) {
    return error(res, "Gagal update produk");
  }
};

export const remove = async (req, res) => {
  try {
    await prisma.product.delete({
      where: { id: Number(req.params.id) }
    });

    return success(res, "Produk berhasil dihapus");
  } catch (err) {
    return error(res, "Gagal menghapus produk");
  }
};
