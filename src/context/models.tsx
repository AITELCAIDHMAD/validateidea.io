
export interface Visitor {
    country: string;
    ISO_A3: string;
    ISO_numeric: string;
    name: string;
    flag: string;
    coordinates: [number, number];
    value: number;
}

export interface Filter {
    id: string;
    name: string;
    value: string;
}


export interface Preferences {
    name: string;
}


