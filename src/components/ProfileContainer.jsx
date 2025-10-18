import ProfileCard from "./ProfileCard";

function ProfileContainer() {
    return(
        <div className="profile-container">
            <h1>User Profiles</h1>

            <ProfileCard name="Charlie" age="28" bio="Metroid is my favorite game series."/>
            <ProfileCard name="Allan" age="32" bio="Doesn't even know what a metroid is." />
            <ProfileCard name="Pim" age="33" bio="He thinks metroid is the name of the main character."/>
        </div>
    );
};

export default ProfileContainer;