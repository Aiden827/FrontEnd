import { useState, useEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import './friendProfile.css'
import { recallFriends, friendStats, addFriend } from '../../../../api'

function FriendProfile() {
  const { state: friend } = useLocation()
  const [ friendData, setFriendData ] = useState({ })
  const [ friendsList, setFriendsList ] = useState([])
  const navigate = useNavigate()

  const hasLoaded = useRef(false)
  const prevListRef = useRef(friendsList)

  useEffect(() => {
    const loadIn = async () => {
      try {
        const data = await friendStats();
        const list = await recallFriends();
        setFriendData(data);
        setFriendsList(list);
        prevListRef.current = list   // baseline: this is not a "new addition"
        hasLoaded.current = true     // now safe to start watching for real changes
      } catch (err) {
        console.error(err, 'could not load')
      }
    }
    loadIn();
  }, [])

  useEffect(() => {
    if (!hasLoaded.current) return // initial data still loading, skip

    const newEntries = friendsList.filter(id => !prevListRef.current.includes(id))
    prevListRef.current = friendsList

    if (newEntries.length === 0) return // nothing actually added

    const syncNewFriends = async () => {
      try {
        for (const id of newEntries) {
          await addFriend({ friend_id: id })
        }
      } catch (err) {
        console.error(err, 'could not add friend')
      }
    }
    syncNewFriends()
  }, [friendsList])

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
          <button className="add-friend-btn" onClick={() => setFriendsList(prev => [...prev, friend.user_id])} disabled={friendsList.includes(friend.user_id)}> {friendsList.includes(friend.user_id) ? 'friend added' : 'Add Friend'}</button>
          <button className="share-fp-btn">Share Profile</button> {/*More complex, needs to send data out of app  */}
        </div>
      </div>
    </div>
  )
}

export default FriendProfile