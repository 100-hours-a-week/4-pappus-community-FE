import { getServerUrl } from '../utils/function.js';
import { normalizePost } from '../utils/post.js';
import { requestJson } from '../utils/request.js';

const POST_LIST_KEYS = [
    'posts',
    'postList',
    'postResponses',
    'postListResponses',
    'content',
    'items',
    'list',
];

const getPostItems = payload => {
    const visited = new Set();
    const queue = [payload];

    while (queue.length > 0) {
        const current = queue.shift();
        if (!current || visited.has(current)) continue;
        if (Array.isArray(current)) return current;

        visited.add(current);

        const matchedKey = POST_LIST_KEYS.find(key =>
            Array.isArray(current[key]),
        );
        if (matchedKey) return current[matchedKey];

        ['data', 'body', 'result', 'page', 'response'].forEach(key => {
            if (current[key] && typeof current[key] === 'object') {
                queue.push(current[key]);
            }
        });
    }

    return [];
};

const normalizePostPage = (data, requestedSize) => {
    const posts = getPostItems(data).map(normalizePost).filter(Boolean);
    const lastPost = posts[posts.length - 1];
    const nextCursor =
        data?.nextCursor ??
        data?.next_cursor ??
        data?.cursor ??
        lastPost?.id ??
        null;

    const hasNext =
        data?.hasNext ??
        data?.has_next ??
        (typeof data?.last === 'boolean' ? !data.last : null) ??
        (typeof data?.isLast === 'boolean' ? !data.isLast : null) ??
        posts.length === requestedSize;

    return {
        posts,
        nextCursor,
        hasNext,
    };
};

const fetchPostPage = async query => {
    const result = await requestJson(
        `${getServerUrl()}/api/posts?${query.toString()}`,
        {
            credentials: 'include',
        },
    );
    const payload = result.body?.data ?? result.data ?? result.body;

    return {
        ...result,
        data: normalizePostPage(payload, Number(query.get('size'))),
    };
};

export const getPosts = (cursor = 0, size = 5) => {
    const query = new URLSearchParams({
        cursor,
        size,
    });

    return fetchPostPage(query);
};

export const searchPosts = (keyword, cursor = 0, size = 5, sort = 'recent') => {
    const query = new URLSearchParams({
        keyword,
        cursor,
        size,
        sort,
    });

    return fetchPostPage(query);
};
