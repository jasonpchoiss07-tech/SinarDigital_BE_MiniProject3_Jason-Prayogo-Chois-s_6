export const generateRandomCode = (length = 6) => {
  let code = "";
  const chars = "0123456789";
  for (let i = 0; i < length; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
};

export const formatPrice = (num) => {
  return Number(num).toLocaleString("id-ID");
};
