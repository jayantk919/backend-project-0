import React from "react";
import "../styles/posts.css";

export default function PostSkeleton() {
  return (
    <div className="skel" aria-hidden="true">
      <div className="skel__media" />
      <div className="skel__body">
        <div className="skel__line w60" />
        <div className="skel__line w80" />
        <div className="skel__line w40" />
      </div>
    </div>
  );
}
