
const photos=[
    {
        title:"montagnes",
        url:"https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85"},
    {
        title:"lac paisible",
        url:"https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=85"},
    {
        title:"forêt",
        url:"https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=85"},
    {
        title:"océan",
        url:"https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=85"},
    {
        title:"désert",
        url:"https://images.unsplash.com/photo-1509415173815-6c7c5b4f6f3c?auto=format&fit=crop&w=1200&q=85"},
    {
        title:"nature",
        url:"https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1200&q=85"},
];

const gallery=document.getElementById("gallery");
const lightbox=document.getElementById("lightbox");
const lightboxImage=document.getElementById("lightboxImage");
const lightboxCaption=document.getElementById("lightboxCaption");
const closeButton=document.getElementById("closeButton");
const previousButton=document.getElementById("previousButton");
const nextButton=document.getElementById("nextButton");
let currentPhotoIndex=0;
photos.forEach(function(photo,index) {
    const button=document.createElement("button");
    button.className="gallery-item";
    const image=document.createElement("img");
    image.src=photo.url;
    image.alt=photo.title;
    const label = document.createElement("span");
    label.className = "photo-label";
    label.textContent = photo.title;
    button.appendChild(image);
    button.appendChild(label);
    button.addEventListener("click",function() {
        openLightbox(index);
    });
    gallery.appendChild(button);
});
function showPhoto(index) {
    currentPhotoIndex=(index + photos.length)%photos.length;
    const photo=photos[currentPhotoIndex];
    lightboxImage.src=photo.url;
    lightboxImage.alt=photo.title;
    lightboxCaption.textContent=photo.title;
}
function openLightbox(index) {
    showPhoto(index);
    lightbox.classList.add("open");
}
function closeLightbox() {
    lightbox.classList.remove("open");
}
function showNextPhoto() {
    showPhoto(currentPhotoIndex+1);
}
function showPreviousPhoto() {
    showPhoto(currentPhotoIndex-1);
}
closeButton.addEventListener("click",closeLightbox);
nextButton.addEventListener("click",showNextPhoto);
previousButton.addEventListener("click",showPreviousPhoto);
lightbox.addEventListener("click",function(event) {
    if(event.target===lightbox) {
        closeLightbox();
    }
});
document.addEventListener("keydown",function(event){
    if (!lightbox.classList.contains("open")){
        return;
    }
    if (event.key==="Escape") {
        closeLightbox();
    }
    if (event.key==="ArrowRight") {
        showNextPhoto();
    }
    if (event.key==="ArrowLeft") {
        showPreviousPhoto();
    }
});