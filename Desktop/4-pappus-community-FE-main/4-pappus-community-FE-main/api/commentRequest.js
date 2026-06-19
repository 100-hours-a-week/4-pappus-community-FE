import { getServerUrl } from '../utils/function.js';
import { requestJson } from '../utils/request.js';

export const deleteComment = (postId, commentId) => {
    const result = requestJson(
        `${getServerUrl()}/api/posts/${postId}/comments/${commentId}`,
        {
            method: 'DELETE',
            credentials: 'include',
        },
    );
    return result;
};

export const updateComment = (postId, commentId, commentContent) => {
    const content =
        typeof commentContent === 'string'
            ? commentContent
            : commentContent?.content ?? commentContent?.commentContent;

    const result = requestJson(
        `${getServerUrl()}/api/posts/${postId}/comments/${commentId}`,
        {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            credentials: 'include',
            body: JSON.stringify({ content }),
        },
    );
    return result;
};
