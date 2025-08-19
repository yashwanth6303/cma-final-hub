const tabs = ["home", "subjects", "materials", "practice", "planner", "exam", "tips"];
const content = {
  home: `<div>Welcome to <b>CMA Final Hub</b>! Use the tabs above to navigate study resources, subjects, planner, and advice for your exam preparation.</div>`,
  subjects: `<h2>Subjects</h2><ul><li>Strategic Financial Management</li><li>Direct Tax Laws and International Taxation</li><li>Corporate Laws & Compliance</li><li>Strategic Cost Management</li><li>Cost and Management Audit</li><li>Indirect Taxation</li><li>Financial Analysis & Business Valuation</li><li>Corporate Financial Reporting</li></ul>`,
  materials: `<h2>Materials</h2><p><a href='https://icmai.in/studentswebsite/Student-index.php'>ICMAI Official Downloads</a></p><p><a href='https://arivupro.com/blogs/cma-india/cma-final-previous-year-question-papers'>Previous Year Papers</a></p>`,
  practice: `<h2>Practice</h2><p>Find mock tests and solutions at <a href='https://bhagyaachievers.com/cma-final/full-syllabus-test-series/plans'>Bhagya Achievers</a>.</p>`,
  planner: `<h2>Planner</h2><p>Set your daily study goals, schedule revision, and track progress.</p>`,
  exam: `<h2>Exam Info</h2><p>Next CMA Final Exam: To be announced on ICMAI official site.</p>`,
  tips: `<h2>Tips</h2><ul><li>Start early, revise regularly.</li><li>Practice past papers and mocks.</li><li>Use official ICMAI materials.</li></ul>`
};

document.addEventListener('DOMContentLoaded', () => {
  // Tab navigation
  tabs.forEach(tab => {
    document.getElementById(tab + '-tab').addEventListener('click', () => {
      tabs.forEach(t => document.getElementById(t + '-tab').classList.remove('active'));
      document.getElementById(tab + '-tab').classList.add('active');
      document.getElementById('tab-content').innerHTML = content[tab];
    });
  });
  // Default Home content
  document.getElementById('tab-content').innerHTML = content['home'];

  // Theme toggle
  document.getElementById('toggle-theme').addEventListener('click', () => {
    const dark = document.body.style.background === 'rgb(34, 34, 34)' || document.body.style.background === '';
    document.body.style.background = dark ? 'white' : '#222';
    document.body.style.color = dark ? '#222' : '#e8e8e8';
  });
});
