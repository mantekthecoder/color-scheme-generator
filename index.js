
    import swal from "https://cdn.jsdelivr.net/npm/sweetalert@2.1.2/+esm";
    
    const colorInput = document.getElementById("colorPicker");
    const schemeType = document.getElementById("scheme-type");
    const btn = document.getElementById("generate");

    btn.addEventListener("click", function() {
        fetch(`https://www.thecolorapi.com/scheme?hex=${colorInput.value.replace("#", "")}&mode=${schemeType.value.toLowerCase()
}&count=5&format=json`)
            .then(response => response.json())
            .then(data => {
                for (let color of data.colors) {
                    const hex = color.hex.value;
                    const div = document.getElementById(`div${data.colors.indexOf(color) + 1}`);
                    div.style.backgroundColor = hex;
                    const hexText = document.getElementById(`hex${data.colors.indexOf(color) + 1}`);
                    hexText.textContent = hex;
                }
            });
    });


    document.querySelectorAll('p').forEach(p => {
        p.addEventListener('click', function() {
            navigator.clipboard.writeText(p.textContent)
                .then(() => {
                    swal("Copied!", "Color copied to clipboard", "success");
                })
                .catch(() => {
                    swal("Error!", "Failed to copy to clipboard", "error");
                })
        })
    })

    document.querySelectorAll('.colorScheme').forEach(div => {
        div.addEventListener('click', function() {
            const num = div.id.replace('div', '');
            const hexText = document.getElementById(`hex${num}`);
            navigator.clipboard.writeText(hexText.textContent)
                .then(() => {
                    swal("Copied!", "Color copied to clipboard", "success");
                })
                .catch(() => {
                    swal("Error!", "Failed to copy to clipboard", "error");
                })
        })
    })

    
