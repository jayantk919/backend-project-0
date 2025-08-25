import React from "react";
import "../styles/posts.css";

export default function PostCard({ post }) {
  // Expected shape you can adapt in your API:
  // { id, imageUrl, caption, author: { name, avatar }, likes, comments }
  const {
    url = "",
    caption = "",
    likes = 0,
    comments = 0,
    author = { name: "Anonymous", avatar: "" },
  } = post ?? {};

  return (
    <article className="post" aria-label="Post">
      <div className="post__media">
        {url ? (
          <img className="post__img" src={url} alt={caption || "post"} loading="lazy" />
        ) : null}
      </div>

      <div className="post__body">
        <div className="post__meta">
          {author?.avatar ? (
            <img className="post__avatar" src={author.avatar} alt={`${author.name}'s avatar`} />
          ) : (
            <span className="post__avatar" aria-hidden="true"></span>
          )}
          <span className="post__author">{author?.name || "Anonymous"}</span>
        </div>

        {caption ? <p className="post__caption">{caption}</p> : null}
      </div>

      <footer className="post__footer" aria-label="Post actions">
        <div className="post__actions">
          <button className="icon-btn" aria-label="Like">
            {/* heart */}
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 20s-7-4.438-7-10a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 5.562-7 10-7 10Z"
                stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button className="icon-btn" aria-label="Comment">
            {/* comment */}
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M21 12a8 8 0 0 1-8 8H7l-4 3 1.5-5A8 8 0 1 1 21 12Z"
                stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        <div className="post__stats" aria-live="polite">
          {likes} likes • {comments} comments
        </div>
      </footer>
    </article>
  );
}
