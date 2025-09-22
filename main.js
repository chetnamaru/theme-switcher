
const divtheme=document.getElementById('theme');
const tgbtn=document.getElementById('btntg');
function applyTheme(theme) {
    if(theme=='dark'){
        divtheme.classList.add('dark-mode');
        divtheme.classList.remove('light-mode');
    }else{
        divtheme.classList.add('light-mode');
        divtheme.classList.remove('dark-mode');
        
    }
    
}
//on page load apply stored theme from localStorage
const savedTheme=localStorage.getItem('theme');
if(savedTheme){
    applyTheme(savedTheme);
}
else{
    //default light-mode
    applyTheme('light');
}

//toggle theme on button click
tgbtn.addEventListener('click',()=>{
    const currtheme=divtheme.classList.contains('dark-mode')?'dark':'light';
    const newtheme=currtheme === 'dark' ? 'light' : 'dark';
    
    localStorage.setItem('theme',newtheme);
    //apply newtheme
    applyTheme(newtheme);
});

