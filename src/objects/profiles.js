// src/objects/profiles.js
const profile = {
    fullName: "arien",
    post: 195,
    followers: 569,
    following: 4,
};

function updateFollowers(count) {
    profile.followers += count;
}

function updateFollowing(count) {
    profile.following += count;
}

function getProfileInfo() {
    return profile;
}

export { profile, updateFollowers, updateFollowing, getProfileInfo };