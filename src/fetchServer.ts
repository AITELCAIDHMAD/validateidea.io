import { BASE_URL, isDemo, isDevelopment } from "./config/config-front-end";
import { useGlobal } from "./context/globalContext";
import { UserData, UserRole } from "./modals/LoginModal";
import { showError } from "./notification/notification";



interface ErrorResponse {
    error: string;
}

interface FetchOptions extends RequestInit {
    retries?: number;
    delayMs?: number;
}
const MAX_RETRIES = 10;

const NON_AUTH_PATHS = ["/api/validateideaUser/gmail2", "/api/domain/list"];

const READ_ONLY_PATHS = ["/api/health/history", "/api/funnel/one", "/list", "/get", "/templates", "/all", "/ai/analytic", "/s3", "/logs", "/getKeys", "/api/validateideaUser/login", "/api/metrics", "/api/metric", "/api/analytic2/", "/api/note/list", "/api/proxy/", "/api/validateideaUser/", "/api/note/recording"];

export async function fetchServer2(path: string, body: any = {}): Promise<ErrorResponse | any> {

    if ((isDemo) && !READ_ONLY_PATHS.some(allowedPath => path.includes(allowedPath))) {
        showError(`This is a read only demo version. Please use the production version to make changes. at https://app.bugrecorder.com ${isDevelopment ? path : ''}`);
        return { error: "This is a read only demo version. Please use the production version to make changes. at https://app.bugrecorder.com" };
    }


    // check if logged in and if not, return error
    const userData = JSON.parse(localStorage.getItem('userData') || '{}') as UserData;
    if (path !== '/api/validateideaUser/gmail2' && !userData.userEmail) {
        return { error: 'You are not logged in. Please login to continue' };
    }

    const response = await fetchServer(path, {
        body: JSON.stringify(body)
    })

    const errorMessage = response.error === "Failed to fetch" ? "Please check your internet connection and try again" : response.error;

    if (response.error && isDevelopment) {
        showError(`${BASE_URL}${path} ${errorMessage}`);
    } else if (response.error && !isDevelopment) {
        showError(`${errorMessage}`);
    }

    return response;
}

export const getDataFromStore = (): { role: UserRole, userData: UserData, selectedDomain: string | null, startDate: string | null, endDate: string | null, selectedTimeName: string | null, selectedFilters: string | null, organizationId: string | null } => {
    const store = useGlobal.getState();

    const userData = JSON.parse(localStorage.getItem('userData') || '{}') as UserData;
    const isAdmin = localStorage.getItem('isAdmin') === "true";
    let organizationId: string | null = null;

    if (isAdmin) {
        const list = JSON.parse(localStorage.getItem('listDomainsOfAllOrganizations') || '[]');
        organizationId = list?.find((org: any) => org?.domains?.includes(store.selectedDomain))?._id || userData?.organizationId;
    } else {
        organizationId = userData?.organizationId || null;
    }

    return {
        userData,
        selectedDomain: store.selectedDomainObject?._id || null,
        startDate: store.timeRange.startDate,
        endDate: store.timeRange.endDate,
        selectedTimeName: store.timeRange.name,
        selectedFilters: JSON.stringify(store.selectedFilters),
        organizationId,
        role: userData.role || 'admin'
    };
}

async function fetchServer(path: string, options: FetchOptions = {}): Promise<ErrorResponse | any> {
    const delayMs = options.delayMs || 1000;
    let lastError: Error = new Error('Error Happened, Please check your internet connection and try again');

    const { userData, selectedDomain, startDate, endDate, selectedTimeName, selectedFilters, organizationId, role } = getDataFromStore();

    if (!NON_AUTH_PATHS.some(allowedPath => path.includes(allowedPath))) {
        if (!userData || !startDate || !endDate || !selectedTimeName) {
            return { error: 'Non Auth Paths' };
        }
    }


    // if role is readonly, then we need to check if the path is in the readonly paths
    if (role === 'read_only' && !READ_ONLY_PATHS.some(allowedPath => path.includes(allowedPath))) {
        return { error: 'You are not allowed to perform this action since you are a readonly user' };
    }

    for (let attempt = 0; attempt < MAX_RETRIES; attempt++) {
        try {
            const response = await fetch(`${BASE_URL}${path}`, {
                ...options,
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-User-Id': encodeURIComponent(userData?.userId || ""),
                    'X-Domain': encodeURIComponent(selectedDomain as string),
                    'X-StartDate': encodeURIComponent(startDate as string),
                    'X-EndDate': encodeURIComponent(endDate as string),
                    'X-SelectedTimeName': encodeURIComponent(selectedTimeName as string),
                    'X-SelectedFilters': encodeURIComponent(selectedFilters as string),
                    'X-Organization-Id': encodeURIComponent(organizationId as string)
                }
            });
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const contentType = response.headers.get('content-type');
            if (!contentType || !contentType.includes('application/json')) {
                const text = await response.text();
                throw new Error(`Expected JSON response but got ${contentType}. Response: ${text}`);
            }

            return await response.json();
        } catch (error) {
            lastError = error as Error;
            if (attempt < MAX_RETRIES - 1) {
                await specialWait(attempt)
            }
        }
    }

    return { error: lastError.message }
}

const specialWait = async (attempt: number) => {
    await new Promise(resolve => {
        const wait = attempt > 6
            ? 10000 // 10 seconds
            : 1000 * Math.pow(2, attempt); // exponential up to attempt 6
        setTimeout(resolve, wait);
    });
}

export const uploadFiles = async (path: string, body: FormData, MAX_RETRIES = 3, delayMs = 1000) => {
    let lastError = new Error('');
    const { userData, selectedDomain, startDate, endDate, selectedTimeName, selectedFilters, organizationId } = getDataFromStore();

    for (let attempt = 0; attempt < MAX_RETRIES; attempt++) {
        try {
            const response = await fetch(`${BASE_URL}${path}`, {
                method: 'POST',
                body: body,
                headers: {
                    'X-User-Id': encodeURIComponent(userData?.userId || ""),
                    'X-Domain': encodeURIComponent(selectedDomain as string),
                    'X-StartDate': encodeURIComponent(startDate as string),
                    'X-EndDate': encodeURIComponent(endDate as string),
                    'X-SelectedTimeName': encodeURIComponent(selectedTimeName as string || ""),
                    'X-SelectedFilters': encodeURIComponent(selectedFilters as string || ""),
                    'X-Organization-Id': encodeURIComponent(organizationId as string),

                }
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const contentType = response.headers.get('content-type');
            if (!contentType || !contentType.includes('application/json')) {
                const text = await response.text();
                throw new Error(`Expected JSON response but got ${contentType}. Response: ${text}`);
            }

            return await response.json();

        } catch (error: any) {
            lastError = error as Error;
            if (attempt < MAX_RETRIES - 1) {
                await new Promise(resolve =>
                    setTimeout(resolve, delayMs * Math.pow(2, attempt))
                );
            }
        }
    }

    return { error: lastError.message };
}

export const downloadFile = async (path: string, body: any, filename: string) => {
    const MAX_RETRIES = isDevelopment ? 10 : 8;
    const delayMs = 2500;
    let lastError: Error | null = null;

    const { userData, selectedDomain, startDate, endDate, selectedTimeName, selectedFilters } = getDataFromStore();

    for (let attempt = 0; attempt < MAX_RETRIES; attempt++) {
        try {
            const response = await fetch(`${BASE_URL}${path}`, {
                method: 'POST',
                body: JSON.stringify(body),
                headers: {
                    'X-User-Id': encodeURIComponent(userData?.userId || ""),
                    'Content-Type': 'application/json',
                    'X-Domain': encodeURIComponent(selectedDomain as string),
                    'X-StartDate': encodeURIComponent(startDate as string),
                    'X-EndDate': encodeURIComponent(endDate as string),
                    'X-SelectedTimeName': encodeURIComponent(selectedTimeName as string),
                    'X-SelectedFilters': encodeURIComponent(selectedFilters as string)
                }
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document?.body?.removeChild(a);
            return { success: true };

        } catch (error: any) {
            lastError = error as Error;
            if (attempt < MAX_RETRIES - 1) {
                await new Promise(resolve =>
                    setTimeout(resolve, delayMs * Math.pow(2, attempt))
                );
            }
        }
    }

    return { error: lastError?.message };
}