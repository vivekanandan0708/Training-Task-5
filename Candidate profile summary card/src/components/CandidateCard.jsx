import "./CandidateCard.css";

function CandidateCard({ candidate }) {

    const handleEdit = () => {
        alert("Edit profile clicked");
    };


    return (
        <div className="profile-card">

            <h2>{candidate.name}</h2>

            <div className="details">

                <p>
                    <span>Email:</span> {candidate.email}
                </p>

                <p>
                    <span>Skill Domain:</span> {candidate.skillDomain}
                </p>

            </div>


            <button onClick={handleEdit}>
                Edit Profile
            </button>


        </div>
    );
}


export default CandidateCard;