let add =document.querySelector('.add');
let wrapper=document.querySelector('.form-wrapper');
add.addEventListener('click',async (event)=>{
let url ='http://localhost:5500/mobiles';
   console.log(wrapper);
    wrapper.classList.add('active');
})