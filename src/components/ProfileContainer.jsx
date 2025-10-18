import ProfileCard from "./ProfileCard";
import allanPic from "../assets/allan.png"; //important note: importing assigns local variables. For images, they can be renamed.
import charliePic from "../assets/charlie.png";
import glepPic from "../assets/glep.png";

function ProfileContainer() {
    return(
        <div className="profile-container">
            <h1>User Profiles</h1>

            <ProfileCard name="Charlie" age="28" bio="Metroid is my favorite game series." image={charliePic}/>
            <ProfileCard name="Allan" age="32" bio="Doesn't even know what a metroid is." image={allanPic} />
            <ProfileCard name="Glep" age="33" bio="He thinks metroid is the name of the main character." image={glepPic}/>
        </div>
    );
};

export default ProfileContainer;