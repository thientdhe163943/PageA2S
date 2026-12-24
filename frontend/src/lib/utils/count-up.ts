/**
 * Tách số trong chuỗi như "1.200+", "98%" hay "4,9" thành hàm trả về chữ ở từng thời điểm (0 là bắt đầu, 1 là đủ), giữ
 * nguyên dấu phân cách và phần chữ hai bên. Chuỗi không có số thì trả về `null`.
 */
export function countUp(value: string): ((progress: number) => string) | null {
  const match = /^(\D*)(\d+(?:[.,]\d+)*)(.*)$/.exec(value);
  if (!match) return null;
  const [, before, number, after] = match;

  // "1.200" là một nghìn hai trăm, còn "4,9" và "4.95" là số thập phân.
  const isGrouped = /^[1-9]\d{0,2}([.,])\d{3}(?:\1\d{3})*$/.exec(number!);
  const separator = isGrouped?.[1] ?? /[.,]/.exec(number!)?.[0] ?? '';
  const decimals = isGrouped || !separator ? 0 : number!.split(separator)[1]!.length;
  const target = Number(isGrouped ? number!.replaceAll(separator, '') : number!.replace(',', '.'));
  if (Number.isNaN(target)) return null;

  return (progress) => {
    if (progress >= 1) return value;
    const current = (target * progress).toFixed(decimals);
    const text = isGrouped
      ? current.replace(/\B(?=(\d{3})+$)/g, separator)
      : current.replace('.', separator || '.');
    return `${before}${text}${after}`;
  };
}
