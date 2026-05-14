

export function nestedJavascriptFunction() {
    const randomHex = Math.floor(Math.random() * 0x1000000).toString(16).padStart(6, '0');
    return `JS result: #${randomHex}`;
}