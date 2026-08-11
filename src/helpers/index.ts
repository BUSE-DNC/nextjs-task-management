export const uniqueId = (): number => {
  return Math.floor(100000 + Math.random() * 900000); // 6 haneli rastgele benzersiz bir sayısal ID üretir
};