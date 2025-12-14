import prisma from "../../utils/prismaClient.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { success, error } from "../../utils/response.js";

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const exist = await prisma.user.findUnique({ where: { email } });
    if (exist) return error(res, "Email sudah terdaftar", 400);

    const hashed = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: { name, email, password: hashed }
    });

    return success(res, "Registrasi berhasil", user);
  } catch (err) {
    return error(res, "Terjadi kesalahan server", 500);
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return error(res, "Email tidak ditemukan", 400);

    const match = await bcrypt.compare(password, user.password);
    if (!match) return error(res, "Password salah", 400);

    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    return success(res, "Login berhasil", { token });
  } catch (err) {
    return error(res, "Terjadi kesalahan server", 500);
  }
};

export const logout = async (req, res) => {
  return success(res, "Logout berhasil (hapus token di client)");
};
