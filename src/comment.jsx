import Post from "./post";

export default function Comment ({comment}) {
    const { name, id, postId } = comment;
    return (
        <div className="card">
            <p>title: {id}</p>
            <h3>comments: {name}</h3>
            <p>postId: {postId}</p>

        </div>
    )
}