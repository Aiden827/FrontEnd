import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import './friendProfile.css'
import { sendFriendRequest } from '../../../../api'

function FriendProfile() {
  const { state: friend } = useLocation()
  const [ requestState, setRequestState ] = useState(friend?.isFriend ? 'friends' : 'idle') // 'idle' | 'sent' | 'friends' | 'error'
  const [ errorMsg, setErrorMsg ] = useState('')
  const navigate = useNavigate()

  const handleAddFriend = async () => {
    try {
      const targetId = friend.user_id ?? friend.friend_id
      const result = await sendFriendRequest(targetId)
      if (result.error) {
        setErrorMsg(result.error)
        setRequestState('error')
        return
      }
      setRequestState('sent')
    } catch (err) {
      setErrorMsg('Could not send request')
      setRequestState('error')
    }
  }

  const buttonLabel = {
    idle: 'Add Friend',
    sent: 'Request Sent',
    friends: 'Friends',
    error: errorMsg,
  }[requestState]

  return (
    <div className="friend-profile-page">
      <div className="friend-profile-card">
        <button className="fp-back" onClick={() => navigate('/friends')}>x</button>
        <div className="fp-avatar">{friend.username}</div>
        <h2 className="fp-name">{friend.username}</h2>
        <div className="fp-stat">
          <span className="fp-stat-label">Streak</span>
          <span className="fp-stat-value">{friend.daysstreak ?? '—'} days</span>
        </div>
        <div className="fp-stat">
          <span className="fp-stat-label">Questions Done</span>
          <span className="fp-stat-value">{friend.questionsdone ?? '—'}</span>
        </div>
        <div className="fp-stat">
          <span className="fp-stat-label">Currently On</span>
          <span className="fp-stat-value">{friend.lessontitle ?? '—'}</span>
        </div>
        <div className="fp-btn-row">
          <button className="add-friend-btn" onClick={handleAddFriend} disabled={requestState === 'sent' || requestState === 'friends'}>
            {buttonLabel}
          </button>
          <button className="share-fp-btn">Share Profile</button> {/*More complex, needs to send data out of app  */}
        </div>
      </div>
    </div>
  )
}

export default FriendProfile