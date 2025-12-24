let result = document.getElementById("BCE");

    function changeColor(color) {
        document.body.style.background = color;
    }

    function myFunc() {
        changeColor('pink');
        result.innerHTML = "Background Color changed";
    }        