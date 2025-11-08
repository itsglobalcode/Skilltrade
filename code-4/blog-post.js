// Blog post data
const blogPosts = {
  1: {
    category: "Getting Started",
    date: "Jan 15, 2025",
    title: "How to Get Started with SkillTrade",
    image: "public/people-learning-together-community.jpg",
  },
  2: {
    category: "Success Stories",
    date: "Jan 10, 2025",
    title: "5 Amazing Skill Trades That Changed Lives",
    image: "public/collaboration-teaching-learning.jpg",
  },
  3: {
    category: "Tips & Tricks",
    date: "Jan 5, 2025",
    title: "10 Tips for Successful Skill Trading",
    image: "public/success-celebration-people.jpg",
  },
}

// Get post ID from URL
const urlParams = new URLSearchParams(window.location.search)
const postId = urlParams.get("id") || "1"

// Load post data
const post = blogPosts[postId]
if (post) {
  document.getElementById("postCategory").textContent = post.category
  document.getElementById("postDate").textContent = post.date
  document.getElementById("postTitle").textContent = post.title
  document.getElementById("postImage").src = post.image
  document.title = `${post.title} - SkillTrade`
}
