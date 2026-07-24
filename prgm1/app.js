let image = ["./Assets/Wolverine.webp", "./Assets/D.jpg", "./Assets/lana.jpg"];
let slide = document.getElementById("Slideshow");
let index = 0;

let channgeImage = () => {
  index++;
  if (index >= image.length) {
    index = 0;
  }
  slide.src = image[index];
};
setInterval(channgeImage, 2000);
