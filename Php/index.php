<?php
session_start();
?>
<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Física</title>
    <link rel="stylesheet" href="/Css/style.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link rel="icon" href="/imagenes/FisicaAtomica.jpg">
</head>

<body>
    
    <nav class="navbar">
        <div class="navbar-container">
            <a href="#" class="logo">Dokea ⚡</a>

            <ul class="navbar-links centered-menu">
                <li><a href="#recursos">Recursos</a></li>
                <li><a href="#curiosidades">Curiosidades</a></li>
                 <li><a href="#aplicaciones">Aplicaciones de la Física</a></li>
                 <li><a href="cursos.html">Aprendizaje</a></li>
                 <li><a href="#temas">Juegos</a></li>
                <li><a href="#footer">Contacto</a></li>
            </ul>

            <div class="burger" onclick="toggleMenu()">
                <i class="fa fa-bars"></i>
            </div>
        </div>
    </nav>

    
    <div class="top-bar">
        <?php if(isset($_SESSION['username'])): ?>
        <span>👋 Hola, <b><?php echo $_SESSION['username']; ?></b></span>
        <a href="logout.php">Cerrar Sesión</a>
        <?php else: ?>
        <a href="login2.php">Iniciar Sesión</a>
        <?php endif; ?>
    </div>

   
    <header class="hero">
    <video class="hero-video" autoplay muted loop>
        <source src="../videos\150865-799327571_small.mp4" type="video/mp4">
        Tu navegador no soporta videos.
    </video>
    <div class="hero-content">
        <h1>⚡ Physics Dokea</h1>
        <p>Explorando el conocimiento científico paso a paso</p>
        <a href="#temas" class="btn-hero">Comenzar</a>
    </div>
</header>

    <section id="aplicaciones" class="timeline aplicaciones">
        <h2>🌍 Aplicaciones de la Física</h2>

        <div class="aplicaciones-grid">
            <div class="aplicacion-card float">
                <div class="card-inner">
                    <div class="card-front">
                        <i class="fa-solid fa-bolt"></i>
                        <h3>Vida Cotidiana</h3>
                        <p>La electricidad que usamos en casa y dispositivos electrónicos.</p>
                        <p>El sonido y las ondas que permiten la comunicación.</p>
                        <p>Óptica aplicada en cámaras, lentes y pantallas.</p>
                    </div>
                    <div class="card-back">
                        <video src="../videos/30158-380473726_tiny.mp4" autoplay muted loop></video>
                    </div>
                </div>
            </div>
            

            <div class="aplicacion-card float">
                <div class="card-inner">
                    <div class="card-front">
                        <i class="fa-solid fa-rocket"></i>
                        <h3>Ciencia y Tecnología</h3>
                        <p>Exploración espacial gracias a la mecánica orbital.</p>
                        <p>Medicina moderna con rayos X, resonancias y láseres.</p>
                        <p>Ingeniería avanzada para puentes, aviones y satélites.</p>
                    </div>
                    <div class="card-back">
                        <video src="../videos\183107-870151708_small.mp4" autoplay muted loop></video>
                    </div>
                </div>
            </div>
        </div>
    </section>


    <section id="recursos" class="resources">
        <h2>📚 Recursos de Aprendizaje</h2>
        <div class="resources-grid">
            <a href="../energia.html"><i class="fa-solid fa-bolt"></i><span>Energía</span></a>
            <a href="../FisicaModem.html"><i class="fa-solid fa-atom"></i><span>Física Moderna</span></a>
            <a href="../relatividad.html"><i class="fa-solid fa-infinity"></i><span>Relatividad</span></a>
            <a href="../termodinamica.html"><i class="fa-solid fa-temperature-high"></i><span>Termodinámica</span></a>
            <a href="../ModelosAtomicos.html"><i class="fa-solid fa-circle-nodes"></i><span>Modelos Atómicos</span></a>
            <a href="../ComposiciónUniverso.html"><i class="fa-solid fa-meteor"></i><span>El Universo</span></a>
            <a href="../LeyesNewton.html"><i class="fa-solid fa-scale-balanced"></i><span>Leyes de Newton</span></a>
            <a href="../fotosintesis.html"><i class="fa-solid fa-leaf"></i><span>Fotosíntesis</span></a>
            <a href="../OndasElectromagneticas.html"><i class="fa-solid fa-wave-square"></i><span>Ondas Electromagnéticas</span></a>
            <a href="../ecuaciones.html"><i class="fa-solid fa-star"></i><span>Ecuaciones</span></a>
        </div>
    </section>
    
    <section id="curiosidades" class="curiosidades">
        <h2>🌌 Curiosidades</h2>
        <div class="curio-cards">
            <div class="curio-card float">
                <div class="card-inner">
                    <div class="card-front"> ⚡ Un fotón recorre 300,000 km en un segundo. </div>
                    <div class="card-back"> <img src="\imagenes\foton.jpg" alt="Curiosidad 1"> </div>
                </div>
            </div>
            <div class="curio-card float">
                <div class="card-inner">
                    <div class="card-front"> ⏳ El tiempo pasa más lento cerca de objetos masivos. </div>
                    <div class="card-back"> <img src="\imagenes\tiempofisic.jpg" alt="Curiosidad 2"> </div>
                </div>
            </div>
            <div class="curio-card float">
                <div class="card-inner">
                    <div class="card-front"> 🌌 El 95% del universo es energía oscura y materia oscura. </div>
                    <div class="card-back"> <img src="\imagenes\universofisic.jpg" alt="Curiosidad 3"> </div>
                </div>
            </div>
            <div class="curio-card float">
                <div class="card-inner">
                    <div class="card-front"> ❄️ En -273 °C las partículas casi dejan de moverse. </div>
                    <div class="card-back"> <img src="\imagenes\particulas.webp" alt="Curiosidad 4"> </div>
                </div>
            </div>
            <div class="curio-card float">
                <div class="card-inner">
                    <div class="card-front"> 🪐 Saturno podría flotar en agua si hubiera una piscina lo suficientemente
                        grande. </div>
                    <div class="card-back"> <img src="\imagenes\saturno.jpeg" alt="Curiosidad 5"> </div>
                </div>
            </div>
            <div class="curio-card float">
                <div class="card-inner">
                    <div class="card-front"> 🔭 Hay más estrellas en el universo que granos de arena en todas las playas
                        de la Tierra. </div>
                    <div class="card-back"> <img src="\imagenes\esrellasuniverso.jpg" alt="Curiosidad 6"> </div>
                </div>
            </div>
            <div class="curio-card float">
                <div class="card-inner">
                    <div class="card-front"> 🌍 La gravedad en la Tierra no es igual en todas partes: varía según la
                        densidad del suelo. </div>
                    <div class="card-back"> <img src="\imagenes\gravedad.jpg" alt="Curiosidad 7"> </div>
                </div>
            </div>
            <div class="curio-card float">
                <div class="card-inner">
                    <div class="card-front"> 💡 Los rayos pueden alcanzar temperaturas cinco veces mayores que la
                        superficie del Sol. </div>
                    <div class="card-back"> <img src="\imagenes\rayos.webp" alt="Curiosidad 8"> </div>
                </div>
            </div>
            <div class="curio-card float">
                <div class="card-inner">
                    <div class="card-front"> 🕳️ Un agujero negro puede distorsionar la luz a su alrededor, creando el
                        efecto de "lente gravitacional". </div>
                    <div class="card-back"> <img src="\imagenes\agujeronegro.webp" alt="Curiosidad 9"> </div>
                </div>
            </div>
            <div class="curio-card float">
                <div class="card-inner">
                    <div class="card-front"> 🚀 Los astronautas en la Estación Espacial Internacional orbitan la Tierra
                        a unos 27,600km/h. </div>
                    <div class="card-back"> <img src="\imagenes\astroboy.webp" alt="Curiosidad 10"> </div>
                </div>
            </div>
            <div class="curio-card float">
                <div class="card-inner">
                    <div class="card-front"> 🌠 Si cayeras en un agujero negro, el tiempo se detendría para ti. </div>
                    <div class="card-back"> <img src="\imagenes\ajugero negro.webp" alt="Curiosidad 11"> </div>
                </div>
            </div>
            <div class="curio-card float">
                <div class="card-inner">
                    <div class="card-front"> 🌀 Un electrón puede estar en dos lugares al mismo tiempo. </div>
                    <div class="card-back"> <img src="\imagenes\electron.webp" alt="Curiosidad 12"> </div>
                </div>
            </div>
        </div>
    </section>



    <section id="temas" class="cards-grid">
        <div class="card" onclick="abrirJuego('../juego2.html')">
            <i class="fa-solid fa-gamepad juego-icon"></i>
            <h3>Atrápalo</h3>
            <p>Solo elije lo mejor</p>
        </div>
        <div class="card" onclick="abrirJuego('../cuestionario.html')">
            <i class="fa-solid fa-gamepad juego-icon"></i>
            <h3>Quizz</h3>
            <p>Desafía tus Conocimientos</p>
        </div>
        <div class="card" onclick="abrirJuego('../memorama.html')">
            <i class="fa-solid fa-gamepad juego-icon"></i>
            <h3>Memorizalo</h3>
            <p>Memoriza tus Conocimientos.</p>
        </div>
        <div class="card" onclick="abrirJuego('../cursos.html')">
            <i class="fa-solid fa-gamepad juego-icon"></i>
            <h3>Cursos</h3>
            <p>Aprende con esto Cursos</p>
        </div>
    </section>


    <footer id="footer" class="footer">
        <div class="footer-content">
            <div class="footer-left">
                <h2>Physics Dokea</h2>
                <p>Explora, aprende y disfruta de la física con nosotros ⚡🌌</p>
                <p class="quote">"La ciencia es la poesía del universo." 🌟</p>
                <p class="quote">"Todo está hecho de átomos y energía." ⚛️</p>
            </div>
            <div class="footer-right">
                <h3>Síguenos</h3>
                <div class="social-icons">
                    <a href="https://www.facebook.com/" target="_blank" class="facebook"><i
                            class="fa-brands fa-facebook-f"></i></a>
                    <a href="https://www.instagram.com/" target="_blank" class="instagram"><i
                            class="fa-brands fa-instagram"></i></a>
                    <a href="https://twitter.com/" target="_blank" class="twitter"><i
                            class="fa-brands fa-twitter"></i></a>
                    <a href="https://www.youtube.com/" target="_blank" class="youtube"><i
                            class="fa-brands fa-youtube"></i></a>
                    <a href="https://www.tiktok.com/" target="_blank" class="tiktok"><i
                            class="fa-brands fa-tiktok"></i></a>
                </div>
            </div>
        </div>
        <div class="footer-bottom">
            <p>© 2025 Physics Dokea | Aprende y Rockea 🤘</p>
        </div>
    </footer>
    <script>
    function abrirJuego(archivoJuego) {
        window.location.href = archivoJuego;
    }

    function toggleMenu() {
        document.querySelector('.navbar-links').classList.toggle('active');
    }
    </script>
    <script src="../Js/script2.js"></script>
</body>

</html>