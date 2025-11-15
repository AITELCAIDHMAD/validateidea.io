export const formatLanguage = (locale: string): string => {
    const [langCode, regionCode] = locale.split('-');

    // Get language name
    let languageName;
    try {
        languageName = new Intl.DisplayNames(['en'], { type: 'language' }).of(langCode);
    } catch {
        languageName = langCode; // fallback to code if not recognized
    }

    // Get region name if present
    let regionName: string | undefined = '';
    if (regionCode) {
        try {
            regionName = new Intl.DisplayNames(['en'], { type: 'region' }).of(regionCode);
        } catch {
            regionName = regionCode;
        }
    }

    return regionName ? `${languageName} (${regionName})` : languageName;
};
