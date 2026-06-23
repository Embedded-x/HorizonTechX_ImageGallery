const images = [
    {
        src: "images/nature1.jpg",
        category: "Nature",
        title: "Mountain"
    },
    {
        src: "images/nature2.jpg",
        category: "Nature",
        title: "River"
    },
    {
        src: "images/nature3.jpg",
        category: "Nature",
        title: "Waterfall"
    },

    {
        src: "images/car1.jpg",
        category: "Cars",
        title: "BMW"
    },

    {
        src: "images/car2.jpg",
        category: "Cars",
        title: "Porsche"
    },

    {
        src: "images/car3.jpg",
        category: "Cars",
        title: "Lamborghini"
    },

    {
        src: "images/animal1.jpg",
        category: "Animals",
        title: "Tiger"
    },

    {
        src: "images/animal2.jpg",
        category: "Animals",
        title: "Lion"
    },

    {
        src: "images/animal3.jpg",
        category: "Animals",
        title: "Dolphin"
    },

    {
        src: "images/tech1.jpg",
        category: "Technology",
        title: "AI"
    },

    {
        src: "images/tech2.jpg",
        category: "Technology",
        title: "Hack"
    },

    {
        src: "images/tech3.jpg",
        category: "Technology",
        title: "Robot"
    }
];

const gallery = document.querySelector(".gallery");
const filterBtns = document.querySelectorAll(".filter-btn");
const searchInput = document.getElementById("search");
const lightbox = document.querySelector(".lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.querySelector(".close");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");
const counter = document.getElementById("counter");
const themeBtn = document.getElementById("theme-toggle");
const downloadBtn = document.getElementById("download-btn");

let currentIndex = 0;
let currentImages = images;

function renderImages(imagesArray) {
    currentImages = imagesArray;
    gallery.innerHTML = "";

    imagesArray.forEach((image) =>{
        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
        <img src = "${image.src}" alt = "${image.title}">
        <h3>${image.title}</h3>
        `;

        gallery.appendChild(card);

        card.addEventListener("click", ()=>{
            currentIndex = currentImages.findIndex((img) =>{
                return img.src === image.src;
            });

            lightbox.style.display = "flex";
            showImage(currentIndex);
        });
    });
}

function showImage(index){
    lightboxImg.src = currentImages[index].src;
    counter.innerText = `${index + 1} / ${currentImages.length}`;
}

renderImages(images);

filterBtns.forEach((button) =>{
    button.addEventListener("click", () => {

        const category = button.innerText;

        if(category === "All") renderImages(images);
        
        else{
            const filteredImages = images.filter((image) =>{
                return image.category === category;
            });

            renderImages(filteredImages);
        }

    });
});

searchInput.addEventListener("input", () =>{
    const searchText = searchInput.value.toLowerCase();

    const filteredImages = images.filter((image) =>{
        return image.title
            .toLowerCase()
            .includes(searchText);
    });

    renderImages(filteredImages);

});

closeBtn.addEventListener("click", ()=>{
    lightbox.style.display = "none";
});

nextBtn.addEventListener("click", ()=>{
    currentIndex++;

    if(currentIndex >= currentImages.length){
        currentIndex = 0;
    }

    showImage(currentIndex);
});

prevBtn.addEventListener("click", ()=>{
    currentIndex--;

    if(currentIndex < 0){
        currentIndex = currentImages.length - 1;
    }

    showImage(currentIndex);
});

document.addEventListener("keydown", (event)=>{

    if(lightbox.style.display !== "flex") return;

    if(event.key === "ArrowRight") nextBtn.click();

    else if(event.key === "ArrowLeft") prevBtn.click();

    else if(event.key === "Escape") closeBtn.click();
})

themeBtn.addEventListener("click", ()=>{
    document.body.classList.toggle("light");

    const mode = document.body.classList.contains("light")
            ?"light"
            :"dark"

    localStorage.setItem("theme",mode);

    themeBtn.innerText = 
           mode === "light"
           ? "☀️ Light Mode"
           : "🌙 Dark Mode"
});

downloadBtn.addEventListener("click", ()=>{
    const link = document.createElement("a");

    link.href = currentImages[currentIndex].src;

    link.download = currentImages[currentIndex].title;

    link.click();
});

const savedTheme = localStorage.getItem("theme");

if(savedTheme === "light"){
    document.body.classList.add("light");
    themeBtn.innerText = "☀️ Light Mode";
} 
