import React, { useState } from 'react';
import axios from 'axios';
import './GithubSearch.css';
import { FaMapMarkerAlt, FaGithub, FaLink } from 'react-icons/fa'; 
import { PiBuildingsFill } from 'react-icons/pi';
import { FaXTwitter } from 'react-icons/fa6';

const GithubSearch = () => {
    const [username, setUsername] = useState('');
    const [profile, setProfile] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!username.trim()) return;
        
        setLoading(true);
        try {
            const response = await axios.get(`https://api.github.com/users/${username}`);
            setProfile(response.data);
            setError(null);
        } catch (err) {
            setProfile(null);
            setError('User Not Found');
        } finally {
            setLoading(false);
        }
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-GB', {
            day: 'numeric', month: 'short', year: 'numeric'
        });
    };

    return (
        <div className='main-container'>
            <h1 className='main-heading'>GitHub Profile Detective</h1>
            
            <form onSubmit={handleSubmit} className='search-form'>
                <input 
                    type='text' 
                    placeholder='Enter Github Username....' 
                    value={username} 
                    className='search-input' 
                    onChange={(e) => setUsername(e.target.value)}
                />
                <button type='submit' className='search-btn' disabled={loading}>
                    {loading ? '...' : 'Search'}
                </button>
            </form>

            {error && <p className='error-msg'>{error}</p>}

            {profile && (
                <div className='profile-container'>
                    <div className='profile-content'>
                        <div className='profile-img'>
                            <img src={profile.avatar_url} alt='Avatar' className='profile-avatar' />
                        </div>

                        <div className='profile-details'>
                            <div className='profile-des'>
                                <div>
                                    <h2 className='profile-name'>{profile.name || profile.login}</h2>
                                    <a href={profile.html_url} target='_blank' rel="noreferrer" className='profile-username'>@{profile.login}</a>
                                </div>
                                <p className='profile-created'>Joined: {formatDate(profile.created_at)}</p>
                            </div>

                            <p className='profile-bio'>{profile.bio || "This profile has no bio"}</p>

                            <div className='profile-stats'>
                                <div className='stat-box'><p>Repos</p><span className='stats'>{profile.public_repos}</span></div>
                                <div className='stat-box'><p>Followers</p><span className='stats'>{profile.followers}</span></div>
                                <div className='stat-box'><p>Following</p><span className='stats'>{profile.following}</span></div>
                            </div>

                            <div className='profile-info-grid'>
                                <p className={!profile.location ? 'not-available' : ''}><FaMapMarkerAlt/> {profile.location || "Not Available"}</p>
                                <p className={!profile.blog ? 'not-available' : ''}><FaLink/> {profile.blog || "Not Available"}</p>
                                <p className={!profile.company ? 'not-available' : ''}><PiBuildingsFill/> {profile.company || "Not Available"}</p>
                                <p className={!profile.twitter_username ? 'not-available' : ''}>
                                    <FaXTwitter/> {profile.twitter_username || "Not Available"}
                                </p>
                            </div>

                            <div className='profile-links'>
                                <a href={profile.html_url} target='_blank' rel="noreferrer" className='profile-url'>
                                    <FaGithub/> View Full GitHub Profile
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default GithubSearch;