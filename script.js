/* loader */
window.addEventListener("load",()=>{
  setTimeout(()=>{
    document.getElementById("loader").classList.add("hide")
  },900)
})

/* reveal */
function reveal(){
  document.querySelectorAll('.reveal').forEach(el=>{
    if(el.getBoundingClientRect().top < window.innerHeight-100){
      el.classList.add('active')
    }
  })
}
window.addEventListener('scroll',reveal)
window.addEventListener('load',reveal)

/* typing */
const text="Computer Science Student | Studying to be a Web Developer"
let i=0
function type(){
  if(i<text.length){
    document.getElementById("typing").innerHTML+=text.charAt(i)
    i++
    setTimeout(type,60)
  }
}
window.addEventListener("load",type)

/* theme */
function toggleTheme(){
  document.body.classList.toggle("light")
}

/* IMAGE VIEWER WITH DESCRIPTION */
let posts=document.querySelectorAll(".post")
let viewer=document.getElementById("viewer")
let viewerImg=document.getElementById("viewerImg")
let viewerDesc=document.getElementById("viewerDesc")
let closeBtn=document.querySelector(".close")

posts.forEach(img=>{
  img.onclick=()=>{
    viewer.style.display="block"
    viewerImg.src=img.src
    viewerDesc.textContent=img.dataset.desc
  }
})

closeBtn.onclick=()=>viewer.style.display="none"

viewer.onclick=(e)=>{
  if(e.target===viewer){
    viewer.style.display="none"
  }
}