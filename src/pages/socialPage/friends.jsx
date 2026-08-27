import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './friends.css';
import './popup.css';
import { recallFriends, friendStats, searchFriends } from '../../../api';

const levenshteinDistance = (a, b) => {
  const rows = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)])
  rows[0] = Array.from({ length: b.length + 1 }, (_, j) => j)
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      rows[i][j] = a[i - 1] === b[j - 1]
        ? rows[i - 1][j - 1]
        : 1 + Math.min(rows[i - 1][j - 1], rows[i - 1][j], rows[i][j - 1])
    }
  }
  return rows[a.length][b.length]
}

const similarityScore = (name = '', query) => {
  const n = name.toLowerCase()
  const q = query.toLowerCase()
  if (n === q) return -2
  if (n.startsWith(q)) return -1
  if (n.includes(q)) return 0
  return levenshteinDistance(n, q)
}

function Profile() {
  const [tab, setTab] = useState('streak')
  const [popup, setPopup] = useState(null)
  const [friendsList, setFriendsList] = useState([ ])
  const [friendData, setFriendData] = useState([ ])
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [friendSearchTerm, setFriendSearchTerm] = useState('')
  const navigate = useNavigate()

  useEffect(() => { const loadFriends = async() => {
    try {
      const fData = await recallFriends();
      const friendInfo = await friendStats()
      setFriendsList(fData);
      setFriendData(friendInfo)
    } catch(err) {
      console.error('could not retrieve friends', err);
    }
  }
    loadFriends();
  }, [])
//debounce effect
  useEffect(() => {
    const debounce = setTimeout(async () => {
      if (searchQuery.length < 2) {
        setSearchResults([])
        return
      }
      try {
        const results = await searchFriends(searchQuery)
        setSearchResults(results.slice(0, 5))
      } catch(err) {
        console.error('Search Failed', err)
      }
    }, 300)
    return () => clearTimeout(debounce)
  }, [searchQuery])

  const sortedList = [...friendData].sort((a,b) => tab === 'Streak'? b.daysstreak - a.daysstreak : b.questionsdone - a.questionsdone)
  const friendIds = new Set(friendsList.map((friend) => friend.user_id ?? friend.friend_id ?? friend.id))
  const displayedFriends = friendSearchTerm.trim()
    ? [...friendsList].sort((a, b) => similarityScore(a.username, friendSearchTerm) - similarityScore(b.username, friendSearchTerm))
    : friendsList

  return (
    <>
      <div className="friends-page">
        <h1 className="friends-page-header">Social</h1>

        <div className="leaderboard-card">
          <div className="leaderboard-switch">
            <button
              className={`switch-option${tab === 'streak' ? ' switch-option--active' : ''}`}
              onClick={() => setTab('streak')}
            >
              Streak
            </button>
            <button
              className={`switch-option${tab === 'Questions Correct' ? ' switch-option--active' : ''}`}
              onClick={() => setTab('Questions Correct')}
            >
              Questions Solved
            </button>
          </div>
          <div className="podium">
            <div className="rank second-rank">
              <span className="rank-number">2</span>
              {sortedList[1] && (tab === 'streak' ? sortedList[1].daysstreak : sortedList[1].questionsdone) > 0 && (
                <>
                  <p className="rank-username">{sortedList[1].username}</p>
                    <p className="rank-amount">{tab === 'streak' ? sortedList[1].daysstreak : sortedList[1].questionsdone}</p>
                </>
              )}
            </div>
            <div className="rank first-rank">
              <span className="rank-number">1</span>
              {sortedList[0] && (tab === 'streak' ? sortedList[0].daysstreak : sortedList[0].questionsdone) > 0 && (
                <>
                  <p className="rank-username">{sortedList[0].username}</p>
                    <p className="rank-amount">{tab === 'streak' ? sortedList[0].daysstreak : sortedList[0].questionsdone}</p>
                </>
              )}
            </div>
            <div className="rank third-rank">
              <span className="rank-number">3</span>
              {sortedList[2] && (tab === 'streak' ?  sortedList[2].daysstreak : sortedList[2].questionsdone) > 0 && (
                <>
                  <p className="rank-username">{sortedList[2].username}</p>
                    <p className="rank-amount">{tab === 'streak' ?  sortedList[2].daysstreak : sortedList[2].questionsdone}</p>
                </>
              )}
            </div>
          </div>
        </div>

        {sortedList[3] && (
          <div className="rank fourth-rank">
            <span className="row-name"> 4 | {sortedList[3].username}: {tab === 'streak' ? sortedList[3].daysstreak : sortedList[3].questionsdone}</span>
          </div>
        )}
        {sortedList[4] && (
          <div className="rank fifth-rank">
            <span className="row-name"> 5 | {sortedList[4].username}: {tab === 'streak' ? sortedList[4].daysstreak : sortedList[4].questionsdone}</span>
          </div>
        )}

        <div className="friends-list">  
          <div className="friends-list-header">Friends</div>
          <div className="friend-search-container">
            <button className="add-friend" onClick={() => setPopup('addFriend')}>Add friend</button>
            <input
              className="friend-search-bar"
              type="text"
              value={friendSearchTerm}
              onChange={(e) => setFriendSearchTerm(e.target.value)}
              placeholder="Search friends..."
            />
          </div>
          {displayedFriends.map((friend, i) => (
            <div
              key={i}
              className="friend-row"
              onClick={() => {
                const stats = friendData.find(f => f.friend_id === friend.friend_id) ?? {}
                navigate(`/friends/${friend.username}`, { state: { ...friend, ...stats, isFriend: true } })
              }}
            >
              {friend.username}
            </div>
          ))}
        </div>
      </div>

      {popup && (
        <div className="popup-overlay" onClick={() => setPopup(null)}>
          <div className="popup-box" onClick={(e) => e.stopPropagation()}>
            <button className="popup-close" onClick={() => setPopup(null)}>✕</button>

            {popup === 'addFriend' && (
              <>
                <h2 className="popup-title">Add a Friend</h2>
                <input
                  className="popup-input"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Enter username..."
                />
                {searchResults.map((user) => (
                  <div
                    key={user.user_id}
                    className={`search-result-row${friendIds.has(user.user_id) ? ' already-friend' : ''}`}
                    onClick={() => {
                      setPopup(null)
                      setSearchQuery('')
                      setSearchResults([])
                      navigate(`/friends/${user.username}`, { state: { ...user, isFriend: friendIds.has(user.user_id) } })
                    }}
                  >
                    {user.username}
                  </div>
                ))}
                <div className="scanning-box">Scan Friend QR</div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  )
}

export default Profile