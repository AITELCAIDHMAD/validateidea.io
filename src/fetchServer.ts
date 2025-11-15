import { BASE_URL, isDevelopment } from "./config/config-front-end";
import { useGlobal } from "./context/globalContext";

interface ErrorResponse {
    error: string;
}

interface FetchOptions extends RequestInit {
    retries?: number;
    delayMs?: number;
}
const MAX_RETRIES = 10;

const NON_AUTH_PATHS = ["/api/user", "/api/domain/list"];


export async function fetchServer2(path: string, body: Record<string, unknown> = {}): Promise<ErrorResponse | Record<string, unknown> | any> {
    const response = await fetchServer(path, {
        body: JSON.stringify(body)
    })

    const errorMessage = response.error === "Failed to fetch" ? "Please check your internet connection and try again" : response.error;

    if (response.error && isDevelopment) {
        console.error(`${BASE_URL}${path} ${errorMessage}`);
    } else if (response.error && !isDevelopment) {
        console.error(`${errorMessage}`);
    }

    return response;
}

const getDataFromStore = (): { userData: Record<string, unknown>, selectedDomain: string | null, startDate: string | null, endDate: string | null, selectedTimeName: string | null, organizationId: string | null } => {
    const store = useGlobal.getState();

    const userData = JSON.parse(localStorage.getItem('userData') || '{}') as Record<string, unknown>;
    const organizationId = userData?.organizationId as string | null;


    return {
        userData,
        selectedDomain: store.selectedDomain,
        startDate: store.timeRange.startDate,
        endDate: store.timeRange.endDate,
        selectedTimeName: store.timeRange.name,
        organizationId: organizationId,
    };
}

async function fetchServer(path: string, options: FetchOptions = {}): Promise<ErrorResponse | Record<string, unknown>> {
    let lastError: Error = new Error('Error Happened, Please check your internet connection and try again');

    const { userData, selectedDomain, startDate, endDate, selectedTimeName, organizationId } = getDataFromStore();

    if (!NON_AUTH_PATHS.some(allowedPath => path.includes(allowedPath))) {
        if (!userData || !startDate || !endDate || !selectedTimeName) {
            return { error: 'Non Auth Paths' };
        }
    }


    for (let attempt = 0; attempt < MAX_RETRIES; attempt++) {
        try {
            const response = await fetch(`${BASE_URL}${path}`, {
                ...options,
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-User-Id': encodeURIComponent(userData?.userId as string || ""),
                    'X-Domain': encodeURIComponent(selectedDomain as string),
                    'X-StartDate': encodeURIComponent(startDate as string),
                    'X-EndDate': encodeURIComponent(endDate as string),
                    'X-SelectedTimeName': encodeURIComponent(selectedTimeName as string),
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
    const { userData, selectedDomain, startDate, endDate, selectedTimeName, organizationId } = getDataFromStore();

    for (let attempt = 0; attempt < MAX_RETRIES; attempt++) {
        try {
            const response = await fetch(`${BASE_URL}${path}`, {
                method: 'POST',
                body: body,
                headers: {
                    'X-User-Id': encodeURIComponent(userData?.userId as string || ""),
                    'X-Domain': encodeURIComponent(selectedDomain as string),
                    'X-StartDate': encodeURIComponent(startDate as string),
                    'X-EndDate': encodeURIComponent(endDate as string),
                    'X-SelectedTimeName': encodeURIComponent(selectedTimeName as string || ""),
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

        } catch (error: unknown) {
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

export const downloadFile = async (path: string, body: unknown, filename: string) => {
    const MAX_RETRIES = isDevelopment ? 10 : 8;
    const delayMs = 2500;
    let lastError: Error | null = null;

    const { userData, selectedDomain, startDate, endDate, selectedTimeName } = getDataFromStore();

    for (let attempt = 0; attempt < MAX_RETRIES; attempt++) {
        try {
            const response = await fetch(`${BASE_URL}${path}`, {
                method: 'POST',
                body: JSON.stringify(body),
                headers: {
                    'X-User-Id': encodeURIComponent(userData?.userId as string || ""),
                    'Content-Type': 'application/json',
                    'X-Domain': encodeURIComponent(selectedDomain as string),
                    'X-StartDate': encodeURIComponent(startDate as string),
                    'X-EndDate': encodeURIComponent(endDate as string),
                    'X-SelectedTimeName': encodeURIComponent(selectedTimeName as string),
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

        } catch (error: unknown) {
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