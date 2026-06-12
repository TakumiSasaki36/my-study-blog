import type { PostIndexItem } from "../../model/types";


export type PostListCardProps = {
    post: PostIndexItem;
    onTagClick?: (tag: string) => void;
}