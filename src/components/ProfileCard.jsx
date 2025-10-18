function ProfileCard(props) {
    return (
        <div className="profile-card">
            <h2>{props.name}</h2>
            <img src={props.image} className="profile-image" alt={`${props.name}'s profile picture`} />
            <p>Age: {props.age}</p>
            <p>Bio: {props.bio}</p>
        </div>
    );
};

export default ProfileCard