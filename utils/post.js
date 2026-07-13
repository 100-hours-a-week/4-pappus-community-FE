const getFirstValue = (...values) =>
    values.find(value => value !== undefined && value !== null);

export const getPostInfo = post =>
    post?.postInfoResponse ??
    post?.postInfo ??
    post?.postInfoDto ??
    post?.postInfoDTO ??
    post?.info ??
    post?.counts ??
    post?.countInfo ??
    {};

export const normalizePostAuthor = post => {
    const author =
        post?.author ??
        post?.userInfoResponse ??
        post?.writerInfoResponse ??
        post?.memberInfoResponse ??
        {};

    return {
        userId: getFirstValue(
            author.userId,
            author.user_id,
            author.id,
            post?.userId,
            post?.user_id,
            post?.writerId,
            post?.writer_id,
        ),
        nickname: getFirstValue(
            author.nickname,
            author.writer,
            author.name,
            post?.nickname,
            post?.writer,
        ),
        profileImageUrl: getFirstValue(
            author.profileImageUrl,
            author.profile_image_url,
            author.profileImage,
            author.profile_image,
            post?.profileImageUrl,
            post?.profile_image_url,
            post?.profileImage,
            post?.profile_image,
        ),
    };
};

export const normalizePost = post => {
    if (!post) return null;

    const postInfo = getPostInfo(post);
    const author = normalizePostAuthor(post);

    return {
        ...post,
        id: getFirstValue(
            post.id,
            post.postId,
            post.post_id,
            postInfo.id,
            postInfo.postId,
            postInfo.post_id,
        ),
        title: getFirstValue(
            post.title,
            post.postTitle,
            post.post_title,
            postInfo.title,
            postInfo.postTitle,
            postInfo.post_title,
        ),
        createdAt: getFirstValue(
            post.createdAt,
            post.createdDate,
            post.created_at,
            post.updatedAt,
            post.updated_at,
            postInfo.createdAt,
            postInfo.createdDate,
            postInfo.created_at,
            postInfo.updatedAt,
            postInfo.updated_at,
        ),
        fileUrl: getFirstValue(
            post.fileUrl,
            post.file_url,
            post.image,
            post.postImageUrl,
            post.post_image_url,
        ),
        likeCount: Number(
            getFirstValue(
                post.likeCount,
                post.like_count,
                post.likes,
                postInfo.likeCount,
                postInfo.like_count,
                postInfo.likes,
                0,
            ),
        ),
        viewCount: Number(
            getFirstValue(
                post.viewCount,
                post.view_count,
                post.views,
                postInfo.viewCount,
                postInfo.view_count,
                postInfo.views,
                0,
            ),
        ),
        commentCount: Number(
            getFirstValue(
                post.commentCount,
                post.comment_count,
                post.comments,
                postInfo.commentCount,
                postInfo.comment_count,
                postInfo.comments,
                0,
            ),
        ),
        author,
    };
};
