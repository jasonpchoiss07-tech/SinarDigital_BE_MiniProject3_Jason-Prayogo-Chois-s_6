import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const profile = async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: {
        id: true,
        name: true,
        email: true,
        createdAt: true
      }
    });

    return res.json({ user });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};
