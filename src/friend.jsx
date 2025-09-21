export default function Friend({friend}){
    console.log(friend);
    const {name, email, username, phone} = friend;
    return(
        <div className="card">
            <h4>name: {name}</h4>
            <p>email: {email}</p>
            <p>userName: {username}</p>
            <p>phone: {phone}</p>
        </div>
    )
}