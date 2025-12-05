document.querySelector('.header_btn').addEventListener('click', function() {
    let skillsSection = document.querySelector('.skills');
    skillsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
});
