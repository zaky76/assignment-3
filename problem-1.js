
function newPrice(currentPrice, discount) {
    if (typeof currentPrice !== 'number' || typeof discount !== 'number' || discount < 0 || discount > 100) {
        return "Invalid";
    }
    else {
        const discountAmount = (currentPrice * discount) / 100;
        const discountPrice = (currentPrice - discountAmount);
        const disPriceThreeDigit = discountPrice.toFixed(3);
        return disPriceThreeDigit;
    }

}

// const newDiscountPrice = newPrice(1000, 10);
// console.log(newDiscountPrice);
