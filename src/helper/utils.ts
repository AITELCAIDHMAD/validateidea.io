export const upperCase = (str: string) => {
    return str?.toUpperCase() || '';
}

export const lowerCase = (str: string) => {
    return str?.toLowerCase() || '';
}

export const capitalize = (str: string | null | undefined) => {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1) || '';
}


export const roundNumberToHumanReadable = (num: number, decimal: number = 2) => {
    if (num >= 1000000) {
        return ((num / 1000000).toFixed(decimal)).replace(/\.00$|\.0$/, '') + 'M';
    } else if (num >= 1000) {
        return ((num / 1000).toFixed(decimal)).replace(/\.00$|\.0$/, '') + 'K';
    } else {
        return Number(num.toFixed(decimal));
    }
}