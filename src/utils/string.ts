export const numberWithCommas = (x: string | number) => {
  return Number(x).toLocaleString();
};

export const numberWithoutCommas = (x: string | number) => {
  return x.toString().replaceAll(/[^0-9]/g, '');
};

export const parseInteger = (x: string): number | null => {
  const parsed = parseInt(x);
  if (isNaN(parsed)) {
    return null;
  }

  return parsed;
};

