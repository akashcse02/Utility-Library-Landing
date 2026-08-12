export const smartCapitalize = (str) => {
    if (!str) return '';
  
    return str.toLowerCase().replace(/\b\w/g, char => char.toUpperCase());
};


export const totalReverse = (str) => {
    if (!str) return '';
    return str.split('').reverse().join('');
};


export const wordReverse = (str) => {
    if (!str) return '';
    return str.split(' ').reverse().join(' ');
};


export const letterReverse = (str) => {
    if (!str) return '';
    return str.split(' ').map(word => word.split('').reverse().join('')).join(' ');
};