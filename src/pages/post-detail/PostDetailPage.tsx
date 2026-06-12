import React, { Suspense, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import "./PostDetailPage.css";

import { MainLayout } from "../../shared/components/layout/main-layout";
import { postIndex, postComponentModules } from "../../features/posts/model/postIndex";
import { navItems } from "./consts";

import { RelatedPosts } from "../../features/posts/components/related-posts";
import { withBase } from "../../shared/lib/withBase";

type MdxModule = { default: React.ComponentType };

const mdxComponentByPath: Record<string, React.LazyExoticComponent<React.ComponentType>> =
    Object.fromEntries(
        Object.keys(postComponentModules).map((path) => [
            path,
            React.lazy(postComponentModules[path] as () => Promise<MdxModule>),
        ])
    );

/**
 * mdx ファイルを検索します．
 * ファイル名は {postId}.mdx であることが前提
 * @param postId 
 * @returns 
 */
function findMdxPathById(postId: string) {
    const keys = Object.keys(postComponentModules);
    return keys.find((k) => k.endsWith(`/${postId}.mdx`)) ?? null;
}

export function PostDetailPage() {
    const { postId } = useParams();

    const post = useMemo(() => {
        if (!postId) return undefined;
        return postIndex.find((p) => p.id === postId);
    }, [postId]);

    const mdxPath = useMemo(() => {
        if (!postId) return null;
        return findMdxPathById(postId);
    }, [postId]);

    const MdxComponent = mdxPath ? mdxComponentByPath[mdxPath] : null;

    const headerProps = {
        siteTitle: post?.title ?? "Post",
        subtitle: post ? post.taxonomyLabels.join(" / ") : "",
        backgroundImages: [
            post?.thumbnail ? post.thumbnail : "/images/header/Geometry.jpg",
        ],
        primaryButtonLabel: "Back to Posts",
        primaryButtonHref: "/posts",
        secondaryButtonLabel: "Books",
        secondaryButtonHref: "/books",
        rotateIntervalMs: 5000,
    };

    return (
        <MainLayout headerProps={headerProps} navigationProps={{ items: navItems }}>
            <section className="post-detail">
                <div className="post-detail__inner">
                    {!post ? (
                        <div className="post-detail__notfound">
                            <h2>Post not found</h2>
                            <p>記事が見つかりませんでした．</p>
                            <Link className="post-detail__back" to="/posts">
                                ← Posts に戻る
                            </Link>
                        </div>
                    ) : (
                        <>
                            {/* Breadcrumb (taxonomy label) */}
                            <nav className="post-detail__breadcrumb" aria-label="Breadcrumb">
                                <Link to="/posts" className="post-detail__crumb">
                                    Posts
                                </Link>
                                {post.taxonomyLabels.map((label, idx) => (
                                    <span key={`${label}-${idx}`} className="post-detail__crumb">
                                        <span className="post-detail__seq">/</span>
                                        {label}
                                    </span>
                                ))}
                            </nav>
                            
                            {/* Meta */}
                            <div className="post-detail__meta">
                                <span>{post.date}</span>
                                {typeof post.readingMinutes === "number" ? (
                                    <span>・ {post.readingMinutes} min</span>
                                ) : null}
                            </div>

                            {/* Content */}
                            <div className="post-detail__content">
                                {MdxComponent ? (
                                    <Suspense fallback={<p>Loading...</p>}>
                                        <MdxComponent />
                                    </Suspense>
                                ) : (
                                    <p>MDX file not found for id: {postId}</p>
                                )}
                            </div>

                            {/* PDFs */}
                            {post.pdfs?.length ? (
                                <section className="post-detail__pdfs">
                                    <h3 className="post-detail__section-title">Attachments</h3>

                                    <ul className="post-detail__pdf-list">
                                        {post.pdfs.map((pdf) => (
                                            <li key={pdf.path} className="post-detail__pdf-item">
                                                <a
                                                    href={withBase(pdf.path)}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="post-detail__pdf-link"
                                                >
                                                    {pdf.label}
                                                </a>

                                                {pdf.embed ? (
                                                    <iframe
                                                        className="post-detail__pdf-embed"
                                                        src={withBase(pdf.path)}
                                                        title={pdf.label}
                                                    />
                                                ) : null}
                                            </li>
                                        ))}
                                    </ul>
                                </section>
                            ) : null}

                            <RelatedPosts
                                currentPost={post}
                                allPosts={postIndex}
                                limit={6}
                            />
                        </>
                    )}
                </div>
            </section>
        </MainLayout>
    );
}