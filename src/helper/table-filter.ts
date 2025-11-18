
import { countryFlags } from "./flags-front-end"

export const tableBrowserFilter = [
    {
        text: 'Chrome',
        value: 'Chrome',
    },
    {
        text: 'Firefox',
        value: 'Firefox',
    },
    {
        text: 'Safari',
        value: 'safari',
    },
    {
        text: 'Edge',
        value: 'edge',
    },
    {
        text: 'Internet Explorer',
        value: 'ie',
    },
    {
        text: 'Opera',
        value: 'Opera',
    },
    {
        text: 'Samsung Internet',
        value: 'Samsung Internet',
    },
    {
        text: 'Brave',
        value: 'Brave',
    },
    {
        text: 'Vivaldi',
        value: 'Vivaldi',
    },
    {
        text: 'Yandex',
        value: 'Yandex',
    },
    {
        text: 'UC Browser',
        value: 'UC Browser',
    },
    {
        text: 'QQ Browser',
        value: 'QQ Browser',
    },
    {
        text: 'Tor Browser',
        value: 'Tor Browser',
    },
    {
        text: 'DuckDuckGo',
        value: 'DuckDuckGo',
    },
    {
        text: 'Mobile Safari',
        value: 'Mobile Safari',
    },
    {
        text: 'Mobile Chrome',
        value: 'Mobile Chrome',
    },

    {
        text: 'Firefox Mobile',
        value: 'Firefox Mobile',
    },
    {
        text: 'WebView',
        value: 'WebView',
    },
    {
        text: 'Facebook In-App Browser',
        value: 'Facebook In-App Browser',
    },
    {
        text: 'Instagram In-App Browser',
        value: 'Instagram In-App Browser',
    },
    {
        text: 'Twitter In-App Browser',
        value: 'Twitter In-App Browser',
    },
    {
        text: 'LinkedIn In-App Browser',
        value: 'LinkedIn In-App Browser',
    },
    {
        text: 'WhatsApp In-App Browser',
        value: 'WhatsApp In-App Browser',
    },
    {
        text: 'Telegram In-App Browser',
        value: 'Telegram In-App Browser',
    },
    {
        text: 'Line In-App Browser',
        value: 'Line In-App Browser',
    },
    {
        text: 'WeChat In-App Browser',
        value: 'WeChat In-App Browser',
    },
    {
        text: 'Other',
        value: 'Other',
    },
    {
        text: 'Unknown',
        value: 'Unknown',
    },
]


export const tableCountryFilter = [
    ...Object.entries(countryFlags).map(([key, country]: [string, any]) => ({
        text: country.flag + " " + country.countryName,
        value: key,
    }))

]


export const tableDeviceFilter = [
    {
        text: 'Desktop',
        value: 'desktop',
    },
    {
        text: 'Mobile',
        value: 'mobile',
    },
    {
        text: 'Tablet',
        value: 'tablet',
    },
    {
        text: 'Console',
        value: 'console',
    },
    {
        text: 'Wearable',
        value: 'wearable',
    },
    {
        text: 'Other',
        value: 'other',
    },
    {
        text: 'Unknown',
        value: 'unknown',
    },
]


export const tableOsFilter = [
    {
        text: 'Windows',
        value: 'Windows',
    },
    {
        text: 'Linux',
        value: 'Linux',
    },
    {
        text: 'macOS',
        value: 'macOS',
    },
    {
        text: 'iOS',
        value: 'iOS',
    },
    {
        text: 'Android',
        value: 'Android',
    },
    {
        text: 'Chrome OS',
        value: 'Chrome OS',
    },
    {
        text: 'Ubuntu',
        value: 'Ubuntu',
    },
    {
        text: 'FreeBSD',
        value: 'FreeBSD',
    },
    {
        text: 'Other',
        value: 'Other',
    },
    {
        text: 'Unknown',
        value: 'Unknown',
    },
]


export const tableErrorStatusFilter = [
    { text: 'UNRESOLVED', value: 'unresolved' },
    { text: 'RESOLVED', value: 'resolved' },
    { text: 'DELETED', value: 'deleted' }
]
