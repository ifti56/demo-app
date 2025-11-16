export default function UserCard({ user }) {
    return (
        <div className="user-card">
            <img src={user.avatar} className="avatar" />
            <h3>{user.name}</h3>
            <p className="role">{user.role}</p>
        </div>
    );
}
            <p className="role">3rd line added</p>
