import { padTo2Digits, resolveImageUrl } from '../../utils/function.js';

const escapeHtml = value =>
    String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');

const formatDate = date => {
    const dateObj = new Date(date);
    if (Number.isNaN(dateObj.getTime())) return '';

    return `${dateObj.getFullYear()}-${padTo2Digits(
        dateObj.getMonth() + 1,
    )}-${padTo2Digits(dateObj.getDate())} ${padTo2Digits(
        dateObj.getHours(),
    )}:${padTo2Digits(dateObj.getMinutes())}:${padTo2Digits(
        dateObj.getSeconds(),
    )}`;
};

const BoardItem = (
    postId,
    date,
    title,
    viewCount,
    imgUrl,
    writer,
    commentCount,
    likeCount,
) => {
    if (title === undefined || title === null) return '';

    const DEFAULT_PROFILE_IMAGE = '../public/image/profile/default.jpg';
    const profileImageUrl = resolveImageUrl(imgUrl, DEFAULT_PROFILE_IMAGE);
    const href = postId === undefined || postId === null
        ? '#'
        : `/html/board.html?id=${postId}`;

    return `
    <a href="${href}">
        <div class="boardItem">
            <h2 class="title">${escapeHtml(title)}</h2>
            <div class="info">
                <h3 class="views">좋아요 <b>${likeCount ?? 0}</b></h3>
                <h3 class="views">댓글 <b>${commentCount ?? 0}</b></h3>
                <h3 class="views">조회수 <b>${viewCount ?? 0}</b></h3>
                <p class="date">${formatDate(date)}</p>
            </div>
            <div class="writerInfo">
                <picture class="img">
                    <img src="${profileImageUrl}" alt="profile">
                </picture>
                <h2 class="writer">${escapeHtml(writer || '알 수 없음')}</h2>
            </div>
        </div>
    </a>
`;
};

export default BoardItem;
