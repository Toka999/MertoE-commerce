const inputAlert=document.getElementById("input-alert");
const dropDown=document.getElementById('suggestionBox');

inputAlert.addEventListener("focus",()=>{
    setTimeout(()=>{
        dropDown.classList.remove('d-none'),
        200
    });
    
});
inputAlert.addEventListener("blur",()=>{
    
    dropDown.classList.add('d-none');
});



function updateMainImage(clickedThumb){
    const BigPic=document.getElementById("big-picture");
    BigPic.src=clickedThumb.src;
    BigPic.alt=clickedThumb.alt;
    document.querySelectorAll('.img-thumbnail').forEach(img => {
        img.style.border = "1px solid #dee2e6";
    });

    
    clickedThumb.style.border = "2px solid #000000";
}

const plus=document.getElementById('plus');
const minus=document.getElementById('minus');
const value=document.getElementById('value');

plus.addEventListener('click',()=>{
    let v=parseInt(value.innerText);
    v+=1;
    value.innerText=v;
});

minus.addEventListener('click',()=>{
    let v=Number(value.innerText);
    if(v<=0){
        value.innerText=0;

    }else{
        value.innerText=v-1;
    }
    
})

const swiper = new Swiper(".mySwiper", {
  slidesPerView: 5,      // Mobile: 1 card
  spaceBetween: 0,      // No gaps between cards
  loop: true,           // Infinite loop
  autoplay: {
    delay: 3000,        // 3 seconds auto-slide
    disableOnInteraction: false,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  }
});



const container = document.getElementById('container');
const bigImage = document.getElementById('big-picture');

container.addEventListener('mousemove', (e) => {
    const rect = container.getBoundingClientRect();
    
    
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    
    bigImage.style.transformOrigin = `${x}% ${y}%`;
    bigImage.style.transform = "scale(2)"; 
});


container.addEventListener('mouseleave', () => {
    bigImage.style.transform = "scale(1)";
    bigImage.style.transformOrigin = "center";
});