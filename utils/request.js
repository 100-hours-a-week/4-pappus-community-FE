import { getServerUrl } from './function.js';

export const parseJsonSafe = async response => {
    const contentType = response.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
        return null;
    }
    try {
        return await response.json();
    } catch (error) {
        return null;
    }
};

export const requestJson = async (url, options = {}) => {
    const makeHeaders = accessToken => {
        const headers = new Headers(options.headers || {});

        if (accessToken) {
            headers.set('Authorization', `Bearer ${accessToken}`);
        }

        return headers;
    };

    let accessToken = localStorage.getItem('accessToken');

    let response = await fetch(url, {
        ...options,
        headers: makeHeaders(accessToken),
        credentials: 'include',
    });

    if (response.status === 401) {
        const refreshResponse = await fetch(`${getServerUrl()}/api/auth/refreshToken`, {
            method: 'POST',
            credentials: 'include',
        });

        if (refreshResponse.ok) {
            const refreshBody = await parseJsonSafe(refreshResponse);
            const newAccessToken = refreshBody?.data?.accessToken || refreshBody?.accessToken;

            if (newAccessToken) {
                localStorage.setItem('accessToken', newAccessToken);

                response = await fetch(url, {
                    ...options,
                    headers: makeHeaders(newAccessToken),
                    credentials: 'include',
                });
            }
        } else {
            localStorage.removeItem('accessToken');
            location.href = '/html/login.html';
        }
    }

    const body = await parseJsonSafe(response);

    return {
        response,
        ok: response.ok,
        status: response.status,
        code: body && body.code ? body.code : null,
        data:
            body && Object.prototype.hasOwnProperty.call(body, 'data')
                ? body.data
                : null,
        body,
    };
};
