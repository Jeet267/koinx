export const formatCurrency = (value: number) => {
  const isNegative = value < 0;
  const absValue = Math.abs(value);
  
  // Format based on magnitude
  let formattedValue = '';
  if (absValue >= 1000000) {
    formattedValue = `$${(absValue / 1000000).toFixed(2)}M`;
  } else if (absValue >= 1000) {
    formattedValue = `$${(absValue / 1000).toFixed(2)}K`;
  } else {
    formattedValue = `$${absValue.toFixed(2)}`;
  }
  
  return isNegative ? `-${formattedValue}` : formattedValue;
};

export const formatStandardCurrency = (value: number) => {
  const isNegative = value < 0;
  const absValue = Math.abs(value);
  const formatted = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(absValue);
  
  return isNegative ? `-${formatted}` : formatted;
};
