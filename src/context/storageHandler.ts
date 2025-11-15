
const KEY_TO_KEEP_IN_LOCAL_STORAGE = ['userId', 'isFirstTimeDomain', 'userEmail', 'mobileWarningShown'];

export function removeLocalStorage() {
    const data: Record<string, string | null> = {};

    KEY_TO_KEEP_IN_LOCAL_STORAGE.forEach(key => {
        data[key] = localStorage.getItem(key);
    });

    localStorage.clear();

    Object.keys(data).forEach(key => {
        if (data[key]) {
            localStorage.setItem(key, data[key]);
        }
    });
}