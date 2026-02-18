<script>
    const imageUpload = document.getElementById('imageUpload');
    const profileDisplay = document.getElementById('profileDisplay');

    imageUpload.addEventListener('change', function() {
        const file = this.files[0];
        if (file) {
            const reader = new FileReader();
            
            // When the file is finished loading...
            reader.onload = function(e) {
                // Update the image source to the file we just picked
                profileDisplay.src = e.target.result;
            }
            
            reader.readAsDataURL(file);
        }
    });
</script>