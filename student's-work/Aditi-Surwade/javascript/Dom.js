
<html>
<head>
</head>
<body>

    <h1 id="heading">Hello, Nashik</h1>

    <button id="btn">Click Me</button>

    <script>
        const h1 = document.getElementById("heading");
        const b1 = document.getElementById("btn");

        b1.addEventListener("click", function() {
            h1.textContent = "Welcome to Nashik";
            h1.style.color = "yellow";
        });
    </script>

</body>
</html>