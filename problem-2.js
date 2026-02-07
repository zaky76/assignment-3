
function validOtp(otp) {
    if (typeof otp !== 'string') {
        return "Invalid";
    }
    else if (otp.length === 8 && otp.startsWith("ph-") ) {
        return true;
    }
    else {
        return false;
    }
}
const inputResultString = validOtp(12345678);
console.log(inputResultString);