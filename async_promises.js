// TODO: Create a Promise that simulates fetching user data
function fetchUserData(userId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (userId > 0) {
        resolve({
          id: userId,
          name: "Ebrahim Easton",
          email: "ebrahim@example.com",
          registrationDate: "2024-01-15"
        });
      } else {
        reject("Invalid userId. Must be positive.");
      }
    }, 1500);
  });
}

// TODO: Create a function that uses template literals for HTML generation
function generateUserHTML(user) {
  return `
    <div class="user-card">
      <h2>${user.name}</h2>
      <p>Email: ${user.email}</p>
      <p>Registered: ${user.registrationDate}</p>
    </div>
  `;
}

// TODO: Create a Promise that simulates fetching user posts
function fetchUserPosts(userId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!userId || userId <= 0) {
        reject("Cannot fetch posts. Invalid userId.");
      } else {
        resolve([
          {
            id: 1,
            title: "Welcome to my first post!",
            content: "This is the beginning of my journey...",
            userId: userId
          },
          {
            id: 2,
            title: "Learning JavaScript",
            content: "Promises are actually fun once you understand them!",
            userId: userId
          }
        ]);
      }
    }, 1000);
  });
}

// TODO: Create a function that chains multiple Promises together
function fetchUserAndPosts(userId) {
  return fetchUserData(userId)
    .then(userData => {
      return fetchUserPosts(userId).then(posts => {
        return {
          user: userData,
          posts: posts
        };
      });
    })
    .catch(error => {
      return { error: error };
    });
}

// TEST the chain
fetchUserAndPosts(1).then(result => console.log(result));


// Simulated async API functions

function fetchUser(userId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (userId > 0) {
                resolve({
                    id: userId,
                    name: `User ${userId}`,
                    email: `user${userId}@example.com`,
                    registrationDate: "2024-01-01"
                });
            } else {
                reject(`Invalid userId: ${userId}`);
            }
        }, 1500);
    });
}

function fetchPosts(userId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (userId > 0) {
                resolve([
                    { userId, postId: 1, title: `Post 1 by User ${userId}` },
                    { userId, postId: 2, title: `Post 2 by User ${userId}` }
                ]);
            } else {
                reject(`Cannot fetch posts for invalid userId: ${userId}`);
            }
        }, 1000);
    });
}


// TODO: Convert Promise chain → async/await

async function getUserWithPosts(userId) {
    try {
        console.log("Fetching user...");
        const user = await fetchUser(userId);

        console.log("Fetching user's posts...");
        const posts = await fetchPosts(userId);

        console.log("Combining data...");
        return { user, posts };
    } catch (err) {
        console.error("Error fetching user or posts:", err);
        return null;
    }
}


// TODO: Fetch multiple users in parallel

async function fetchMultipleUsers(userIds) {
    const promises = userIds.map(async (id) => {
        try {
            return await fetchUser(id);
        } catch (err) {
            console.error(`Error fetching user ${id}:`, err);
            return null; // Keep only successful users
        }
    });

    const results = await Promise.all(promises);
    return results.filter(u => u !== null);
}


// TODO: Fetch users and their posts in parallel

async function fetchUsersWithPosts(userIds) {
    try {
        console.log("Fetching all users...");

        const users = await fetchMultipleUsers(userIds);

        console.log("Fetching posts for all users in parallel...");

        const postsPromises = users.map(u => fetchPosts(u.id));
        const allPosts = await Promise.all(postsPromises);

        // Combine user with their posts
        return users.map((user, index) => ({
            user,
            posts: allPosts[index]
        }));

    } catch (err) {
        console.error("Error fetching users with posts:", err);
        return [];
    }
}


// TODO: Test success cases

async function runTests() {
    console.log("=== Test: Single user fetch ===");
    console.log(await getUserWithPosts(1));

    console.log("=== Test: Multiple user fetch ===");
    console.log(await fetchMultipleUsers([1, 2, 3]));

    console.log("=== Test: Users with posts ===");
    console.log(await fetchUsersWithPosts([1, 2]));

    console.log("=== Test: Error handling ===");
    console.log(await getUserWithPosts(-5)); // Invalid
    console.log(await fetchMultipleUsers([1, -1, 2])); // One invalid
    console.log(await fetchUsersWithPosts([1, -3, 4])); // One invalid user
}

runTests();
