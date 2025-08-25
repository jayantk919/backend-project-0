import React, { useEffect, useMemo, useState } from "react";
import PostCard from "../components/PostCard.jsx";
import PostSkeleton from "../components/PostSkeleton";
import "../styles/posts.css";
import axios from "axios";


export default function PostsPage() {

  const [postData, setPostData] = useState([])

  const fetchData = async ()=>{
    const data = await axios.get('http://localhost:3000/api/posts')
    setPostData(data.data) 
     
  }

  useEffect(()=>{
    fetchData()
  })
  
  
  
  // Wire your API logic here (TanStack Query / Axios / etc.)
  // Keep these as placeholders for now:
  const loading = false;     // set true while fetching
  const error = null;        // set an error object/string on failure
  const posts = postData;          // set your fetched array here

  const showEmpty = !loading && !error && posts?.length === 0;

  const skeletons = useMemo(
    () => Array.from({ length: 6 }).map((_, i) => <PostSkeleton key={i} />),
    []
  );

  return (
    <main className="posts" aria-live="polite">
      <header className="posts__heading">
        <h2 className="posts__title">Posts</h2>

        {/* Optional UI controls (no logic yet) */}
        <div className="posts__toolbar">
          <input
            className="input"
            type="search"
            placeholder="Search caption…"
            aria-label="Search posts"
            // onChange={(e)=> setQuery(e.target.value)}
          />
        </div>
      </header>

      {error ? (
        <div className="empty" role="alert">
          Something went wrong. Please try again.
        </div>
      ) : (
        <section className="grid" aria-label="Posts grid">
          {loading && skeletons}
          {!loading &&
            posts?.map((p) => <PostCard key={p._id} post={p} />)}
          {showEmpty && (
            <div className="empty" style={{ gridColumn: "1 / -1" }}>
              No posts yet. Be the first to post!
            </div>
          )}
        </section>
      )}

      {/* Pagination UI (hook it to your API later) */}
      <nav className="pagination" aria-label="Pagination">
        <button className="page-btn" aria-label="Previous page">Prev</button>
        <button className="page-btn" aria-current="page">1</button>
        <button className="page-btn">2</button>
        <button className="page-btn">3</button>
        <button className="page-btn" aria-label="Next page">Next</button>
      </nav>
    </main>
  );
}
