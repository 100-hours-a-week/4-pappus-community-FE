import { getServerUrl } from '../utils/function.js';
import { requestJson } from '../utils/request.js';

export const userSignup = async data => {
    const result = await requestJson(`${getServerUrl()}/api/users`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
    });
    return result;
};

export const checkEmail = async email => {
    const query = new URLSearchParams({ email });
    const result = await requestJson(
        `${getServerUrl()}/api/users/email/check?${query.toString()}`,
        {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        },
    );
    return result;
};

export const checkNickname = async nickname => {
    const query = new URLSearchParams({ nickname });
    const result = await requestJson(
        `${getServerUrl()}/api/users/nickname/check?${query.toString()}`,
        {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        },
    );
    return result;
};

export const fileUpload = async file => {
    const result = await requestJson(
        `${getServerUrl()}/api/images/users`,
        {
            method: 'POST',
            body: file,
        },
    );
    return result;
};
