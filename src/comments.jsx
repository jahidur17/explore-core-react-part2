import { use } from "react";
import Comment from "./comment";

export default function Comments({ fetchComments }) {
    const comments = use(fetchComments);
    console.log(comments);
  return (
    <div>
      <h3>comments: {comments.length}</h3>
      {
        comments.map(comment => <Comment key={comment.id} comment={comment}></Comment>)
      }
    </div>
  );
}