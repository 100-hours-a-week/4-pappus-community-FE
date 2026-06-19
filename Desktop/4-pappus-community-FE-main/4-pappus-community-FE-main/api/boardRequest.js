import { getServerUrl } from '../utils/function.js';
import { normalizePost } from '../utils/post.js';
import { requestJson } from '../utils/request.js';

const normalizeComment = comment => {
    if (!comment) return null;

    return {
        ...comment,
        id: comment.id ?? comment.commentId,
        author:
            comment.author ?? {
                userId: comment.userId,
                nickname: comment.nickname,
                profileImageUrl: comment.profileImageUrl ?? comment.profileImage,
            },
    };
};

export const getPost = async postId => {
    const result = await requestJson(`${getServerUrl()}/api/posts/${postId}`, {
        credentials: 'include',
    });

    return {
        ...result,
        data: normalizePost(result.data ?? result.body),
    };
};

export const deletePost = async postId => {
    const result = await requestJson(`${getServerUrl()}/api/posts/${postId}`, {
        method: 'DELETE',
        credentials: 'include',
    });
    return result;
};

export const writeComment = async (pageId, comment) => {
    const result = await requestJson(`${getServerUrl()}/api/posts/${pageId}/comments`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({ content: comment }),
    });
    return result;
};

export const getComments = async postId => {
    const result = await requestJson(`${getServerUrl()}/api/posts/${postId}/comments`, {
        credentials: 'include',
    });
    return {
        ...result,
        data: (result.data?.comments ?? result.data ?? [])
            .map(normalizeComment)
            .filter(Boolean),
    };
};

export const likePost = async postId => {
    const result = await requestJson(`${getServerUrl()}/api/posts/${postId}/likes`, {
        method: 'POST',
        credentials: 'include',
    });
    return result;
};

export const unlikePost = async postId => {
    const result = await requestJson(`${getServerUrl()}/api/posts/${postId}/likes`, {
        method: 'DELETE',
        credentials: 'include',
    });
    return result;
};
