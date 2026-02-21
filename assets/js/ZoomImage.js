document.addEventListener("DOMContentLoaded", function () {
    const zoomImages = document.querySelectorAll(".zoom-image");
    const modal = new bootstrap.Modal(document.getElementById("imageZoomModal"));
    const modalImage = document.getElementById("modalImage");
  
    zoomImages.forEach((image) => {
      image.addEventListener("click", function () {
        modalImage.src = this.src; // Set the modal image source to the clicked image
        modal.show(); // Show the modal
      });
    });
  });
