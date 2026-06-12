import type { PostIndexItem } from "../../model/types";

export type RelatedPostsProps = {
    currentPost: PostIndexItem;
    allPosts: PostIndexItem[];
    limit?: number;
};