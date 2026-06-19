export const getServerUrl = () => {
    const configUrl =
        typeof window !== 'undefined' &&
            window.__APP_CONFIG__ &&
            window.__APP_CONFIG__.API_BASE_URL
            ? String(window.__APP_CONFIG__.API_BASE_URL).trim()
            : '';

    if (configUrl) {
        return configUrl.replace(/\/+$/, '');
    }

    const host = window.location.hostname;
    return host.includes('localhost')
        ? 'http://localhost:8080'
        : `http://${host}:8080`;
};

export const resolveImageUrl = (url, fallback = null) => {
    if (!url) return fallback;
    if (/^https?:\/\//i.test(url)) return url;
    const normalizedPath = url.startsWith('/') ? url : `/${url}`;
    return `${getServerUrl()}${normalizedPath}`;
};

export const refreshAccessToken = async () => {
    const res = await fetch(`${getServerUrl()}/api/auth/refreshToken`, {
        method: 'POST',
        credentials: 'include',
    });

    if (!res.ok) return null;

    const body = await res.json();
    const accessToken = body?.data?.accessToken || body?.accessToken;

    if (!accessToken) return null;

    localStorage.setItem('accessToken', accessToken);

    return accessToken;
};

export const authCheck = async () => {
    let accessToken = localStorage.getItem('accessToken');

    if (!accessToken) {
        accessToken = await refreshAccessToken();
    }

    if (!accessToken) {
        location.href = '/html/login.html';
        return null;
    }

    let response = await fetch(`${getServerUrl()}/api/users/me`, {
        method: 'GET',
        headers: {
            Authorization: `Bearer ${accessToken}`,
        },
        credentials: 'include',
    });

    if (response.status === 401) {
        accessToken = await refreshAccessToken();

        if (!accessToken) {
            location.href = '/html/login.html';
            return null;
        }

        response = await fetch(`${getServerUrl()}/api/users/me`, {
            method: 'GET',
            headers: {
                Authorization: `Bearer ${accessToken}`,
            },
            credentials: 'include',
        });
    }

    return response;
};

export const authCheckReverse = async () => {
    const accessToken = localStorage.getItem('accessToken');

    if (accessToken) {
        location.href = '/';
    }
};

// 이메일 유효성 검사
export const validEmail = email => {
    const REGEX =
        /^[0-9a-zA-Z]([-_.]?[0-9a-zA-Z])*@[0-9a-zA-Z]([-_.]?[0-9a-zA-Z])*.[a-zA-Z]{2,3}$/i;
    return REGEX.test(email);
};

export const validPassword = password => {
    const REGEX =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,20}$/;
    return REGEX.test(password);
};

export const validNickname = nickname => {
    const REGEX = /^[가-힣a-zA-Z0-9]{2,10}$/;
    return REGEX.test(nickname);
};

export const prependChild = (parent, child) => {
    parent.insertBefore(child, parent.firstChild);
};

/**
 *
 * @param {File} file  이미지 파일
 * @param {boolean} isHigh? : true면 origin, false면  1/4 사이즈
 * @returns
 */
export const fileToBase64 = (file, isHigh) => {
    return new Promise((resolve, reject) => {
        const size = isHigh ? 1 : 4;
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = e => {
            const img = new Image();
            img.src = e.target.result;
            img.onload = () => {
                const width = img.width / size;
                const height = img.height / size;
                const elem = document.createElement('canvas');
                elem.width = width;
                elem.height = height;
                const ctx = elem.getContext('2d');
                ctx.drawImage(img, 0, 0, width, height);
                resolve(ctx.canvas.toDataURL());
            };
            img.onerror = e => {
                reject(e);
            };
        };
        reader.onerror = e => {
            reject(e);
        };
    });
};

/**
 *
 * @param {string} param
 * @returns
 */
export const getQueryString = param => {
    const params = new URLSearchParams(window.location.search);
    return params.get(param);
};

export const padTo2Digits = number => {
    return number.toString().padStart(2, '0');
};
