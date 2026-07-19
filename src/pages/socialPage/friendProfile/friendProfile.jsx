import { useState, useEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import './friendProfile.css'
import { recallFriends, friendStats, addFriends } from '../../../../api'




function FriendProfile() {
  const { state: friend } = useLocation()
  const [ friendData, setFriendData ] = useState({ })
  const [ friendsList, setFriendsList ] = useState([])
  const navigate = useNavigate()

  useEffect(() => { const loadIn = async() => {
    try {
      const data = await friendStats();
      const list = await recallFriends();
      setFriendData(data);
      setFriendsList(list);
    } catch(err) {
      console.error(err, 'could not load')
    }
  }
    loadIn();
  })

  /*useEffect(() => {
    const timer = setTimeout(() => {
      if (isInitialRef.current === true ) {
        isInitialRef.current = false;
      } else {
        addFriends
        });
      }
    }, 500);
    
    return () => clearTimeout(timer);
  }, [friendsList]); */


  return (
    <div className="friend-profile-page">
      <div className="friend-profile-card">
        <button className="fp-back" onClick={() => navigate('/friends')}>x</button>
        <div className="fp-avatar">{friendData.username}</div>
        <h2 className="fp-name">{friend.name}</h2>
        <div className="fp-stat">
          <span className="fp-stat-label">Streak</span>
          <span className="fp-stat-value">{friend.streak} days</span>
        </div>
        <div className="fp-stat">
          <span className="fp-stat-label">Questions Done</span>
          <span className="fp-stat-value">{friend.solved}</span>
        </div>
        <div className="fp-stat">
          <span className="fp-stat-label">Currently On</span>
          <span className="fp-stat-value">{friend.lesson}</span>
        </div>
        <div className="fp-btn-row">
          <button className="add-friend-btn" onClick={() => setFriendsList(i => friendsList.push(i))}>Add Friend</button>
          <button className="share-fp-btn">Share Profile</button> {/*More complex, needs to send data out of app  */}
        </div>
      </div>
    </div>
  )
}

export default FriendProfile
