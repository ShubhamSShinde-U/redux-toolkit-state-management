import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../app/store";
import { fetchPosts } from "../app/slices/postSlice";

function Component2() {
  const dispatch = useDispatch<AppDispatch>();
  const { posts, loading, error } = useSelector(
    (state: RootState) => state.posts
  );

  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div>
      <h1>Posts</h1>
      {posts &&
        posts.map((post: any) => (
          <div style={{border:'1px solid gray',marginBottom:'8px'}} key={post.id}>{post.body}</div>
        ))}
    </div>
  );
}

export default Component2;
