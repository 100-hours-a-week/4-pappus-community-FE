import { getServerUrl } from '../utils/function.js';
import { requestJson } from '../utils/request.js';

export const userModify = async (userId, changeData) => {
    const result = await requestJson(
        `${getServerUrl()}/api/users/${userId}`,
        {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            credentials: 'include',
            body: JSON.stringify(changeData),
        }
    );

    return result;
};

export const userDelete = async userId => {
    const result = await requestJson(`${getServerUrl()}/api/users/${userId}`, {
        method: 'DELETE',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
    });
    return result;
};
