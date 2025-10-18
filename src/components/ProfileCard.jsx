function ProfileCard(props) {
    return (
        <div className="profile-card">
            <h2>{props.name}</h2>
            <img src={props.image} className="profile-image" />
            <p>{props.age}</p>
            <p>{props.bio}</p>
        </div>
    );
};

export default ProfileCard