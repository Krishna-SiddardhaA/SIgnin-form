const signupBtn = document.getElementById('goSignup');
const signinBtn = document.getElementById('goSignin');

const bigbox1 = document.querySelector('.bigbox1');
const bigbox2 = document.querySelector('.bigbox2');

signupBtn.addEventListener('click', () => {
    bigbox2.classList.add('slide-left');
    bigbox1.classList.remove('slide-right');
});

signinBtn.addEventListener('click', () => {
    bigbox1.classList.add('slide-right');
    bigbox2.classList.remove('slide-left');
});
