// Currency definitions and conversion hook

export const currencies = {
    LSO: { symbol: 'M', label: 'LSO (Lesotho)' },
    ZAR: { symbol: 'R', label: 'ZAR (South Africa)' },
    USD: { symbol: '$', label: 'USD (Global)' },
    GBP: { symbol: '£', label: 'GBP (UK)' }
};

const rates = { LSO: 1, ZAR: 1, USD: 0.053, GBP: 0.042 };

export const useCurrency = (basePriceLSO, currentCurrency) => {
    const symbol = currencies[currentCurrency].symbol;
    const converted = (basePriceLSO * rates[currentCurrency]).toLocaleString(undefined, {
        minimumFractionDigits: currentCurrency === 'USD' || currentCurrency === 'GBP' ? 2 : 0
    });
    return `${symbol}${converted}`;
};

export const getConvertedPrice = (basePriceLSO, currentCurrency) => {
    const symbol = currencies[currentCurrency].symbol;
    const rate = rates[currentCurrency];
    const price = (basePriceLSO * rate).toLocaleString(undefined, {
        minimumFractionDigits: currentCurrency === 'USD' || currentCurrency === 'GBP' ? 2 : 0
    });
    return `${symbol}${price}`;
};
