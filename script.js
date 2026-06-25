const COLLEGE = 'Dr. D.Y. Patil Institute of Technology';

const reviews = [
  { name: 'Pranjali Ingole', branch: 'CS', text: 'Material was really helpful. Greatful for your efforts!' },
  { name: 'Harshad Tayade', branch: 'MECHANICAL', text: 'Appreciate your efforts 👍' },
  { name: 'Tejaswini Sapkal', branch: 'CS', text: 'Question banks provided were really helpful.' },
  { name: 'Tanmayee Gaikwad', branch: 'E&TC', text: 'Thanks for the notes and study material honestly it was really helpful...' },
  { name: 'Tejaswini Sajjan', branch: 'IT', text: 'Great help , thank you for the hard work but' },
  { name: 'Parth Kalyankar', branch: 'CIVIL', text: 'This group helps me a lot, thank you to all admins' },
  { name: 'Siddhi sanjay nalawade', branch: 'CIVIL', text: 'Excellent teaching...The concepts were explained very clearly...' },
  { name: 'Nayan Rathod', branch: 'CS', text: 'It helped me a lot especially for M Ii and PPS.Thank you sem scholar...' },
  { name: 'Advait Vijay Rishipathak', branch: 'A&R', text: 'Helpful for sppu examination' },
  { name: 'Aayush', branch: 'CS', text: 'Nice' },
  { name: 'Prathmesh shivaji sonawane', branch: 'AI&DS', text: 'Very good' },
  { name: 'Vedant sanjay kothawade', branch: 'IT', text: 'Best work doing by the team it helps us most' },
  { name: 'Darshani v kumavat', branch: 'CS', text: 'Helpful' },
  { name: 'Aditya Jadhav', branch: 'E&TC', text: 'It was helpful' },
  { name: 'Manthan Ashok Unde', branch: 'IT', text: 'Thank you so much for doing help us in our end semister examination day\'s... 🙏🏻' },
  { name: 'Shweta Gaikwad', branch: 'CS', text: 'Nice studie material is provided with good question banks' },
  {
    name: 'Anjor Ingawale',
    branch: 'CS',
    text: 'The questions provided and the guidance really helped me alot in this exam.\nAll the senior students helped us even when they had their exam so I thank all of them.',
  },
  {
    name: 'Vivek Rajendra Nimbalkar',
    branch: 'CIVIL',
    text: 'Sem scholars\n\nI really appreciate your work , study material like PYQ , notes , IMP questions were really helpful to me and bcz of it I was able to give my best in exam',
  },
  { name: 'Kakkad ishika', branch: 'MECHANICAL', text: 'Very good' },
  { name: 'Riya milani', branch: 'IT', text: 'This group was really helpful' },
  { name: 'Yash chavan', branch: 'IT', text: 'Not to good' },
  { name: 'Harsh Pardhi', branch: 'AI&DS', text: 'Nice teaching and guidiance..' },
  {
    name: 'Nirmitee suhas Chaudhari',
    branch: 'MECHANICAL',
    text: 'Thanks for guiding properly taking seperate sessions for solving doubts as u took graphics session it was very helpful for us...giving us imp questions topics...',
  },
];

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getInitials(name) {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
}

function createReviewCard(review, index) {
  const card = document.createElement('article');
  card.className = 'review-card';
  card.style.transitionDelay = `${index * 0.04}s`;

  if (review.text.length >= 80) {
    card.classList.add('review-card--long');
  }

  card.innerHTML = `
    <div class="review-card__header">
      <div class="review-card__avatar" aria-hidden="true">${escapeHtml(getInitials(review.name))}</div>
      <div class="review-card__info">
        <h3 class="review-card__name">${escapeHtml(review.name)}</h3>
        <p class="review-card__college">${COLLEGE}</p>
      </div>
    </div>
    <div class="review-card__badges">
      <span class="badge badge--fe">FE Engineering</span>
      <span class="badge badge--branch">${escapeHtml(review.branch)}</span>
    </div>
    <p class="review-card__text">${escapeHtml(review.text)}</p>
  `;

  return card;
}

function initReviews() {
  const grid = document.getElementById('reviews-grid');
  const sorted = [...reviews].sort((a, b) => b.text.length - a.text.length);

  sorted.forEach((review, i) => {
    grid.appendChild(createReviewCard(review, i));
  });
}

function initScrollAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.fade-in, .review-card').forEach((el) => {
    observer.observe(el);
  });
}

initReviews();
initScrollAnimations();
