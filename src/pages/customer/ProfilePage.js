import React from 'react';
import './ProfilePage.css';

const ProfilePage = ({ user }) => {
    if (!user) {
        return <p>Please log in to see your profile.</p>;
    }

    return (
        <div className="profile-page">
            <h1>My Profile</h1>
            <div>
                <p><strong>Name:</strong> {user.name}</p>
                <p><strong>Email:</strong> {user.email}</p>
                <p><strong>Address:</strong> {user.address || 'Not provided'}</p>
            </div>
            {/* Dummy payment and other settings can go here */}
            <h2>Dummy Payment Screen</h2>
            <p>This is a placeholder for the payment screen. In a real application, this would be a secure form to manage payment methods.</p>
            <button>Add New Card</button>
        </div>
    );
};

export default ProfilePage;