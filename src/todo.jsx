export default function Todo ({todo}) {
    const {title, id} = todo

    return (
        <div className="card">
            <h3>Todo: {title}</h3>
            <p>Id: {id}</p>

        </div>
    )
}