const BASE_URL = 'https://app.netlify.com/projects/calm-strudel-f70bf6/overview'

/* Auth APIs */
export const signup = (data) => fetch(`${BASE_URL}/auth/signup`,
    {
        method: 'POST',
        headers: {
            "Content-Type": 'application/json',
        },
        body: JSON.stringify(data)
    }).then(res => res.json());

export const login = (data) => fetch(`${BASE_URL}/auth/login`,
    {
        method: 'POST',
        headers: {
            "Content-Type": 'application/json',
        },
        body: JSON.stringify(data)
    }).then(res => res.json());

export const recallUser = () => fetch(`${BASE_URL}/auth/recallUser`, {
    headers: {
        "Authorization": `Bearer ${localStorage.getItem('token')}`
    }
}).then(res => res.json());

/* Friend APIs */
export const recallFriends = () => fetch(`${BASE_URL}/friend/recallFriends`, {
    headers: {
        "Authorization": `Bearer ${localStorage.getItem('token')}`
    }
}).then(res => res.json());

export const addFriend = (data) => fetch(`${BASE_URL}/friend/addFriend`,{
    method: 'POST',
    headers: { 
        "Content-Type": 'application/json',
        "Authorization": `Bearer ${localStorage.getItem('token')}`
    },
    body: JSON.stringify(data),
}).then(res => res.json());

export const friendStats = (user_id) => fetch(`${BASE_URL}/friend/friendStats?user_id=${user_id}`, {
    headers: {
        "Authorization": `Bearer ${localStorage.getItem('token')}`
    }
}).then(res => res.json());

export const searchFriends = (username) => fetch(`${BASE_URL}/friend/searchFriends?username=${username}`, {
    headers: {
        "Authorization": `Bearer ${localStorage.getItem('token')}`
    }
}).then(res => res.json())


/*Goal APIs */
export const recallGoals = () => fetch(`${BASE_URL}/goals/recallGoals`, {
    headers: {
            "Authorization": `Bearer ${localStorage.getItem('token')}`
    }
}).then(res => {
    if (!res.ok) throw new Error(`recallGoals failed: ${res.status}`)
    return res.json()
});


export const createGoals = (data) => fetch(`${BASE_URL}/goals/createGoal`, {
    method: 'POST',
    headers: {
        "Content-Type": 'application/json',
        "Authorization": `Bearer ${localStorage.getItem('token')}`
    },
    body: JSON.stringify(data),
}).then(res => res.json());

export const updateGoals = (data) => fetch(`${BASE_URL}/goals/updateGoals`, {
    method: 'PUT',
    headers: {
        "Content-Type": 'application/json',
        "Authorization": `Bearer ${localStorage.getItem('token')}`
    },
    body: JSON.stringify(data),
}).then(res => res.json());

export const deleteGoal = (goalId) => fetch(`${BASE_URL}/goals/deleteGoal`, {
    method: 'DELETE',
    headers: {
        "Content-Type": 'application/json',
        "Authorization": `Bearer ${localStorage.getItem('token')}`
    },
    body: JSON.stringify({ goal_id: goalId }),
}).then(res => res.json());

/* Stats APIs */
export const recallStats = () => fetch(`${BASE_URL}/stats/recallStats`, {
    headers: {
        "Authorization": `Bearer ${localStorage.getItem('token')}`
    }
}).then(res => {
    if (!res.ok) throw new Error(`recallStats failed: ${res.status}`)
    return res.json()
});

export const updateStats = (data) => fetch(`${BASE_URL}/stats/updateStats`, {
    method: 'put',
    headers: {
        "Content-Type": 'application/json',
        "Authorization": `Bearer ${localStorage.getItem('token')}`
    },
    body: JSON.stringify(data),
}).then(res => res.json());

export const completeQuestion = (data) => fetch(`${BASE_URL}/stats/completeQuestion`, {
    method: 'post',
    headers: {
        "Content-Type": 'application/json',
        "Authorization": `Bearer ${localStorage.getItem('token')}`
    },
    body: JSON.stringify(data),
}).then(res => res.json());

/* User Settings APIs */
export const recallSettings = () => fetch(`${BASE_URL}/uSettings/recallSettings`, {
    headers: {
        "Authorization": `Bearer ${localStorage.getItem('token')}`
    }
}).then(res => res.json())

export const updateSettings = (data) => fetch(`${BASE_URL}/uSettings/updateSettings`, {
    method: `put`,
    headers: {
        "Content-Type": 'application/json',
        "Authorization": `Bearer ${localStorage.getItem('token')}`
    },
    body: JSON.stringify(data),
}).then(res => res.json());


/* Visible APIs */
export const recallVisible = () => fetch(`${BASE_URL}/visible/recallVisible`, {
    headers: {
        "Authorization": `Bearer ${localStorage.getItem('token')}`
    }
}).then(res => res.json());

export const updateVisible = (data) => fetch(`${BASE_URL}/visible/updateVisible`, {
    method: 'put',
    headers: {
        "Content-Type": 'application/json',
        "Authorization": `Bearer ${localStorage.getItem('token')}`
    },
    body: JSON.stringify(data),
}).then(res => res.json());


/*wrong table APIs */
export const recallWrong = () => fetch(`${BASE_URL}/wrong/recallWrong`, {
    headers: {
        "Authorization": `Bearer ${localStorage.getItem('token')}`
    }
}).then(res => res.json());

export const addWrong = (data) => fetch(`${BASE_URL}/wrong/addWrong`, {
    method: 'POST',
    headers: {
        "Content-Type": 'application/json',
        "Authorization": `Bearer ${localStorage.getItem('token')}`
    },
    body: JSON.stringify(data),
}).then(res => res.json());

export const increaseWrong = (question_id) => fetch(`${BASE_URL}/wrong/increaseWrong/${question_id}`, {
    method: 'put',
    headers: {
        "Authorization": `Bearer ${localStorage.getItem('token')}`
    }
}).then(res => res.json());

export const reduceWrong = (question_id) => fetch(`${BASE_URL}/wrong/reduceWrong/${question_id}`, {
    method: 'put',
    headers: {
        "Authorization": `Bearer ${localStorage.getItem('token')}`
    }
}).then(res => res.json());


/*retrieving content APIs */
export const getUnits = () =>
    fetch(`${BASE_URL}/content/getUnits`, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
    }).then(res => res.json());

export const getLessons = (unit_id) =>
    fetch(`${BASE_URL}/content/getLessons/${unit_id}`, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
    }).then(res => res.json());

function shuffle(array) {
  return array
    .map((item) => ({ item, sortKey: Math.random() }))
    .sort((a, b) => a.sortKey - b.sortKey)
    .map(({ item }) => item)
}

function normalizeQuestion(row) {
  const choices = [
    { key: 'correct', text: row.correct, isCorrect: true,  explanation: row.correctreason },
    { key: 'wrong1',  text: row.wrong1,  isCorrect: false, explanation: row.wrong1reason },
    { key: 'wrong2',  text: row.wrong2,  isCorrect: false, explanation: row.wrong2reason },
    { key: 'wrong3',  text: row.wrong3,  isCorrect: false, explanation: row.wrong3reason },
  ]
  return {
    id: row.question_id,
    lessonId: row.lesson_id,
    text: row.question_text,
    topic: row.topic,
    counter: row.weight ?? null, // only present on getReview rows, null for lesson rows
    choices: shuffle(choices)
  }
}

export const getQuestions = (lesson_id, limit) =>
  fetch(`${BASE_URL}/content/getQuestions?lesson_id=${lesson_id}${limit ? `&limit=${limit}` : ''}`, {
    headers: { "Authorization": `Bearer ${localStorage.getItem('token')}` }
  })
    .then(res => res.json())
    .then(rows => rows.map(normalizeQuestion))

export const getReview = (lessonIds, limit = 10) => {
    const params = lessonIds.map(id => `lesson_ids=${id}`).join('&');
    return fetch(`${BASE_URL}/content/getReview?${params}&limit=${limit}`, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
    }).then(res => res.json())
    .then(rows => rows.map(normalizeQuestion));
};



export const submitLessonResults = (lessonId, results) =>
  fetch(`${BASE_URL}/content/submitLessonResults`, {
    method: 'POST',
    headers: {
      "Content-Type": 'application/json',
      "Authorization": `Bearer ${localStorage.getItem('token')}`
    },
    body: JSON.stringify({ lessonId, results })
  }).then(res => res.json())

export const submitReviewResults = (results) =>
  fetch(`${BASE_URL}/content/submitReviewResults`, {
    method: 'POST',
    headers: {
      "Content-Type": 'application/json',
      "Authorization": `Bearer ${localStorage.getItem('token')}`
    },
    body: JSON.stringify({ results })
  }).then(res => res.json())



export const getNotifs = () => 
  fetch(`${BASE_URL}/notifs/recallNotifs`, {
    headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
  }).then(res => res.json())

export const updateNotifs = (notif_id, isRead) => 
  fetch(`${BASE_URL}/notifs/updateNotifs`, {
    method: 'PUT',
    headers: {
      "Content-Type": 'application/json',
      "Authorization": `Bearer ${localStorage.getItem('token')}`
    },
    body: JSON.stringify({ notif_id, isRead })
  }).then(res => res.json())

export const createNotif = (type, message) => {
  return fetch(`${BASE_URL}/notifs/createNotif`, {
    method: 'POST',
    headers: {
      "Content-Type": 'application/json',
      "Authorization": `Bearer ${localStorage.getItem('token')}`
    },
    body: JSON.stringify({ type, message })
  }).then(res => res.json())
}

export const sendFriendRequest = (friendId) =>
    fetch(`${BASE_URL}/friend/sendFriendRequest`, {
        method: 'POST',
        headers: {
            "Content-Type": 'application/json',
            "Authorization": `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ friend_id: friendId })
    }).then(res => res.json())

export const respondFriendRequest = (notif_id, action) =>
    fetch(`${BASE_URL}/friend/respondFriendRequest`, {
        method: 'POST',
        headers: {
            "Content-Type": 'application/json',
            "Authorization": `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ notif_id: notif_id, action })
    }).then(res => res.json())