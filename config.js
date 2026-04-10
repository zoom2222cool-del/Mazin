
const _0x55ef = "0JzQsNC30LjQvTEyMzQ="; 

function checkAccess(input) {
    if (!input) return false;
    // Кодируем введенный текст в Base64 и сравниваем
    try {
        const encoded = btoa(unescape(encodeURIComponent(input)));
        return encoded === _0x55ef;
    } catch (e) {
        return false;
    }
}