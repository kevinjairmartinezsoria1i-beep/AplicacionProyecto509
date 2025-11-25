'use strict';

const TOPICS = [
  { id: 'mec_kin', title: 'Cinemática', desc: 'MRU, MRUA, gráficas y desplazamientos.' },
  { id: 'mec_dyn', title: 'Dinámica', desc: 'Leyes de Newton, fuerzas y fricción.' },
  { id: 'ener', title: 'Trabajo y Energía', desc: 'Trabajo, energía cinética y potencial.' },
  { id: 'mov_ro', title: 'Rotación', desc: 'Torque, momento de inercia y energía rotacional.' },
  { id: 'fluidos', title: 'Fluidos', desc: 'Presión, Bernoulli y empuje.' },
  { id: 'term', title: 'Termodinámica', desc: 'Calor, leyes y procesos termodinámicos.' },
  { id: 'opt', title: 'Óptica', desc: 'Reflexión, refracción y lentes.' },
  { id: 'ep', title: 'Electrostática', desc: 'Carga, campo, potencial y circuitos básicos.' },
  { id: 'mag', title: 'Magnetismo', desc: 'Campos magnéticos, inducción y motores.' },
  { id: 'cuant', title: 'Física Moderna', desc: 'Relatividad, fotones y física cuántica.' }
];


const QUESTIONS = {
  mec_kin: [
    { q: '¿Cuál es la unidad de la fuerza en el SI?', opts: ['Newton','Joule','Pascal','Watt'], a:0 },
    { q: 'Velocidad media se define como:', opts: ['d / t','t / d','F / m','E / q'], a:0 },
    { q: 'En MRUA la posición sigue:', opts: ['x = x0 + v0 t + ½ a t²','x = x0 + v t','x = v t²','x = a t'], a:0 },
    { q: 'Un cuerpo parte de reposo y acelera a 2 m/s² ¿v a 5s?', opts: ['10 m/s','5 m/s','7 m/s','2 m/s'], a:0 },
    { q: 'La pendiente de x-t representa:', opts: ['Velocidad','Aceleración','Fuerza','Tiempo'], a:0 },
    { q: 'El área bajo v-t es:', opts: ['Desplazamiento','Velocidad','Fuerza','Tiempo'], a:0 },
    { q: 'Caída libre cerca de la Tierra a ≈', opts: ['9.8 m/s²','1 m/s²','0 m/s²','4.9 m/s²'], a:0 },
    { q: 'Si a = 0, el movimiento es:', opts: ['MRU','MRUA','Circular','Oscilatorio'], a:0 },
    { q: 'Rapidez es una magnitud:', opts: ['Escalar','Vectorial','Direccional','Acelerada'], a:0 },
    { q: 'Desplazamiento depende de:', opts: ['Posición inicial y final','Trayectoria total','Velocidad media','Tiempo total'], a:0 },
    { q: 'Velocidad instantánea es la derivada de:', opts: ['Posición respecto al tiempo','Velocidad respecto al tiempo','Aceleración','Fuerza'], a:0 },
    { q: 'Aceleración media =', opts: ['Δv / Δt','Δx / Δv','v / t','m / F'], a:0 },
    { q: 'Movimiento parabólico combina:', opts: ['MRU horizontal + MRUA vertical','Dos MRU','Dos MRUA','MRU + circular'], a:0 },
    { q: 'Un móvil recorre distancias iguales en tiempos iguales →', opts: ['Uniforme','Acelerado','Retardado','Oscilatorio'], a:0 },
    { q: 'La unidad de velocidad en SI es:', opts: ['m/s','km/h','m','s'], a:0 },
    { q: 'Si v aumenta linealmente en el tiempo, la aceleración es:', opts: ['Constante','Cero','Variable','Infinita'], a:0 },
    { q: 'En MRUA la gráfica v-t es:', opts: ['Línea recta','Parábola','Senoidal','Horizontal'], a:0 },
    { q: 'Para pasar de km/h a m/s multiplicas por:', opts: ['1/3.6','3.6','1000','3600'], a:0 },
    { q: 'Velocidad inicial se denota frecuentemente como:', opts: ['v0','v','vi','a0'], a:0 },
    { q: 'La fórmula v² = v0² + 2 a Δx corresponde a:', opts: ['MRUA','MRU','Movimiento circular','Oscilatorio'], a:0 }
  ],

  mec_dyn: [
    { q: '¿Quién formuló las leyes del movimiento?', opts: ['Newton','Einstein','Galileo','Maxwell'], a:0 },
    { q: 'Segunda ley en forma básica:', opts: ['F = m·a','E = m·c²','p = m·v','W = F·d'], a:0 },
    { q: 'Peso =', opts: ['m·g','F/m','m·a','m·v'], a:0 },
    { q: 'Fricción estática normalmente es:', opts: ['Mayor que la cinética','Menor que la cinética','Igual','Inexistente'], a:0 },
    { q: 'Fuerza normal es:', opts: ['Perpendicular a la superficie','Paralela a la superficie','A favor de movimiento','Siempre cero'], a:0 },
    { q: 'Cuando ΣF = 0, el cuerpo:', opts: ['Tiene velocidad constante o reposo','Acelera','Cambia masa','Gana energía'], a:0 },
    { q: 'Impulso =', opts: ['F·Δt','m·a','v·t','E·t'], a:0 },
    { q: 'Cantidad de movimiento (momentum) p =', opts: ['m·v','F·t','m·a','v²'], a:0 },
    { q: 'Colisiones elásticas conservan:', opts: ['Energía cinética y momento','Solo energía','Solo momento','Nada'], a:0 },
    { q: 'Trabajo es positivo cuando:', opts: ['F y desplazamiento tienen componente en la misma dirección','F es perpendicular','No hay desplazamiento','F opuesta'], a:0 },
    { q: 'Potencia es:', opts: ['Trabajo/tiempo','Energía total','Fuerza·distancia','Velocidad·masa'], a:0 },
    { q: 'Una fuerza centrípeta apunta hacia:', opts: ['Centro del círculo','Tangente','Afuera del círculo','Arriba'], a:0 },
    { q: 'La fricción rodante es menor que la de deslizamiento:', opts: ['Verdadero','Falso','No aplica','Solo en líquidos'], a:0 },
    { q: 'Tensión en una cuerda ideal transmite:', opts: ['La misma fuerza','Energía térmica','Corriente','Presión'], a:0 },
    { q: 'La fuerza neta produce:', opts: ['Aceleración','Velocidad constante','Cambio de masa','Energía extra'], a:0 },
    { q: 'Sistema en equilibrio es cuando:', opts: ['ΣF = 0 y Στ = 0','Solo ΣF = 0','Solo Στ = 0','Ninguno'], a:0 },
    { q: 'La ley de Hooke (resorte):', opts: ['F = -k x','F = m a','W = F d','p = m v'], a:0 },
    { q: 'Momento de una fuerza =', opts: ['F·d_perpendicular','F·t','m·v','I·ω'], a:0 },
    { q: 'Si duplicas la masa y mantienes F, la aceleración:', opts: ['Se reduce a la mitad','Duplica','No cambia','Se anula'], a:0 },
    { q: 'Fuerzas conservativas (ej. gravedad) tienen trabajo dependiente de:', opts: ['Posición inicial y final','Trayectoria','Tiempo','Velocidad'], a:0 }
  ],

  ener: [
    { q: 'Ley de conservación de la energía dice:', opts: ['La energía total se conserva en sistemas cerrados','Se crea energía','Se destruye energía','Solo existe energía térmica'], a:0 },
    { q: 'Energía cinética =', opts: ['½ m v²','m g h','F·d','P·t'], a:0 },
    { q: 'Energía potencial gravitatoria =', opts: ['m g h','½ m v²','k x²','P·V'], a:0 },
    { q: 'Trabajo neto = cambio en', opts: ['Energía cinética','Energía potencial','Masa','Presión'], a:0 },
    { q: 'Potencia media =', opts: ['W / Δt','F·d','m·a','V·I'], a:0 },
    { q: 'Un Joule equivale a', opts: ['N·m','W·s','kg·m','V·A'], a:0 },
    { q: 'Si no hay rozamiento, la energía mecánica total', opts: ['Se conserva','Se disipa','Aumenta','Desaparece'], a:0 },
    { q: 'Energía en un resorte estirado =', opts: ['½ k x²','m g h','½ m v²','F d'], a:0 },
    { q: 'Rendimiento (%) =', opts: ['E útil / E entrada × 100','P / V','F·d / t','m / V'], a:0 },
    { q: 'Trabajo realizado por una fuerza constante =', opts: ['F·d·cosθ','F + d','F / d','m g h'], a:0 },
    { q: 'La energía térmica se mide en', opts: ['Joules','Kelvin','Watts','Newton'], a:0 },
    { q: 'Potencia eléctrica P =', opts: ['V·I','I / V','V / R','I² / R'], a:0 },
    { q: 'Energía potencial depende de', opts: ['Configuración y fuerzas conservativas','Velocidad','Tiempo','Temperatura'], a:0 },
    { q: 'Trabajo negativo indica que la fuerza', opts: ['Se opone al desplazamiento','Favorece el desplazamiento','No existe','Genera energía'], a:0 },
    { q: 'Efecto de fricción transforma energía mecánica en', opts: ['Térmica','Potencial','Nuclear','Eléctrica'], a:0 },
    { q: 'Para doblar la velocidad, la energía cinética', opts: ['Se cuadruplica','Se duplica','Se mantiene','Se reduce'], a:0 },
    { q: 'Energía mecánica total =', opts: ['Ecin + Epot','Ecin - Epot','P·t','F·d'], a:0 },
    { q: 'Trabajo por variable F(x) =', opts: ['Área bajo la curva F-x','F·d','P·V','I·V'], a:0 },
    { q: 'La potencia instantánea =', opts: ['F·v','W / t','m·a','P·V'], a:0 },
    { q: 'Un sistema disipativo pierde energía principalmente por', opts: ['Rozamiento','Conservación','Campo magnético','Gravedad'], a:0 }
  ],

  mov_ro: [
    { q: 'Velocidad angular se mide en:', opts: ['rad/s','m/s','Hz','rpm'], a:0 },
    { q: 'Relación lineal-rotacional v =', opts: ['ω · r','v = r / ω','ω = r / v','r = v²'], a:0 },
    { q: 'Torque τ =', opts: ['F · r · sinθ','m · a','p · t','F / r'], a:0 },
    { q: 'Momento de inercia I depende de', opts: ['Distribución de masa','Temperatura','Velocidad','Color'], a:0 },
    { q: 'Ecuación rotacional análoga F = m a es', opts: ['Στ = I · α','F = m / a','P = F · v','E = m · c²'], a:0 },
    { q: 'Energía rotacional =', opts: ['½ I ω²','½ m v²','τ · θ','I α²'], a:0 },
    { q: 'Conservación del momento angular se cumple si', opts: ['No hay torques externos','Hay fricción','Varía la masa','Hay trabajo externo'], a:0 },
    { q: 'Un cuerpo rueda sin deslizar si', opts: ['v = ω r','v = 0','ω = 0','r = 0'], a:0 },
    { q: 'Precesión es', opts: ['Cambio lento en la orientación de un eje rotante','Aumento de velocidad','Reducción de masa','Cambio de temperatura'], a:0 },
    { q: 'Momento de inercia unidad', opts: ['kg·m²','N·m','J','m/s²'], a:0 },
    { q: 'Torque produce', opts: ['Rotación','Traslación','Calor','Carga eléctrica'], a:0 },
    { q: 'Cuando aumenta I y τ constante, α', opts: ['Disminuye','Aumenta','No cambia','Se hace negativa'], a:0 },
    { q: 'Momento angular L =', opts: ['I · ω','m · v','r · F','F · t'], a:0 },
    { q: 'Trabajo rotacional W =', opts: ['τ · θ','F · d','P · t','I · α'], a:0 },
    { q: 'Cuando un disco gira sin fricción la energía rotacional', opts: ['Se conserva','Aumenta','Disminuye','Se transforma en masa'], a:0 },
    { q: 'Unidad de torque', opts: ['N·m','J','W','Pa'], a:0 },
    { q: 'Aceleración angular α =', opts: ['Δω / Δt','Δθ / Δt','F / m','v / r'], a:0 },
    { q: 'Sistema con simetría rotacional simplifica cálculo de', opts: ['I','E','T','P'], a:0 },
    { q: 'Rueda que gira con más masa en el borde tiene I', opts: ['Mayor','Menor','Igual','Nulo'], a:0 },
    { q: 'Rotor de un motor sufre torque porque', opts: ['Interacción campo-corriente','Fricción','Gravedad','Presión'], a:0 }
  ],

  fluidos: [
    { q: 'La densidad ρ =', opts: ['m / V','F / A','P · V','m · g'], a:0 },
    { q: 'Unidad de presión SI:', opts: ['Pascal (Pa)','Bar','atm','Joule'], a:0 },
    { q: 'Principio de Pascal dice', opts: ['Presión aplicada se transmite por igual','Los fluidos no tienen masa','La presión depende sólo de la temperatura','El empuje es cero'], a:0 },
    { q: 'Principio de Arquímedes habla de', opts: ['Empuje igual al peso de fluido desplazado','Presión atmosférica','Viscosidad','Densidad relativa'], a:0 },
    { q: 'Número de Reynolds indica', opts: ['Tipo de flujo (laminar/turbulento)','Presión','Temperatura','Viscosidad'], a:0 },
    { q: 'Ecuación de continuidad para flujo incompresible', opts: ['A1 v1 = A2 v2','P1 = P2','ρ1 = ρ2','V = constante'], a:0 },
    { q: 'En tubo Venturi, si v aumenta, presión', opts: ['Disminuye','Aumenta','Se mantiene','Oscila'], a:0 },
    { q: 'Viscosidad es', opts: ['Resistencia interna al flujo','Densidad','Presión','Velocidad'], a:0 },
    { q: 'Empuje es fuerza que actúa', opts: ['Hacia arriba','Hacia abajo','Lateral','En círculo'], a:0 },
    { q: 'Si densidad objeto < densidad fluido:', opts: ['Flota','Se hunde','Se vaporiza','Explota'], a:0 },
    { q: 'Barómetro mide', opts: ['Presión atmosférica','Temperatura','Densidad','Velocidad del viento'], a:0 },
    { q: 'Caudal Q =', opts: ['A · v','F · d','m / t','P · V'], a:0 },
    { q: 'Fluido ideal se considera', opts: ['Incompresible y sin viscosidad','Con viscosidad alta','Compresible','Con fricción'], a:0 },
    { q: 'Teorema de Bernoulli combina', opts: ['Presión + ½ρv² + ρgh = constante','PV = nRT','F = m a','E = m c²'], a:0 },
    { q: 'Densidad típica agua ≈', opts: ['1000 kg/m³','1 kg/m³','100 kg/m³','10,000 kg/m³'], a:0 },
    { q: 'Tensión superficial produce', opts: ['Formación de gotas','Aumento de presión','Disminución de masa','Cambio de color'], a:0 },
    { q: 'El flujo laminar tiene', opts: ['Capas paralelas y ordenadas','Movimiento caótico','Alta turbulencia','Presión nula'], a:0 },
    { q: 'El flujo turbulento es', opts: ['Desordenado y caótico','Ordenado','Inexistente','Estacionario'], a:0 },
    { q: 'Aplicación del principio de Arquímedes', opts: ['Barcos flotando','Circuitos eléctricos','Calefacción','Propulsión a chorro'], a:0 },
    { q: 'Efecto de incrementar sección A en tubería (mismo caudal)', opts: ['Disminuye velocidad','Aumenta presión','Invariante','Desaparece flujo'], a:0 }
  ],

  term: [
    { q: 'Unidad de temperatura en SI:', opts: ['Kelvin (K)','Celsius','Fahrenheit','Rankine'], a:0 },
    { q: 'La primera ley de termodinámica expresa:', opts: ['ΔU = Q - W','PV = nRT','E = m c²','F = m a'], a:0 },
    { q: 'Un proceso adiabático es aquel que ocurre sin', opts: ['Intercambio de calor','Cambio de presión','Trabajo','Transferencia de masa'], a:0 },
    { q: 'La entropía mide', opts: ['Desorden del sistema','Energía total','Presión','Volumen'], a:0 },
    { q: 'Cero absoluto =', opts: ['0 K','0 °C','-273 °C','273 K'], a:0 },
    { q: 'Calor específico c se usa en', opts: ['Q = m c ΔT','P = F / A','W = F d','E = mc²'], a:0 },
    { q: 'Máquina de Carnot es', opts: ['Motor térmico ideal y reversible','Bomba de agua','Compresor','Alternador'], a:0 },
    { q: 'Conducción es transferencia de calor por', opts: ['Contacto directo','Corrientes del fluido','Radiación','Reacción química'], a:0 },
    { q: 'Convección ocurre en', opts: ['Líquidos y gases','Sólidos','Vacío','Metales únicamente'], a:0 },
    { q: 'Radiación térmica puede viajar en', opts: ['Vacío','Solo en líquidos','Solo en sólidos','Solo en gases'], a:0 },
    { q: 'La ley de los gases ideales:', opts: ['PV = nRT','E = m c²','F = m a','Q = m c ΔT'], a:0 },
    { q: 'El calor latente está relacionado con', opts: ['Cambio de fase sin ΔT','Aumento de temperatura','Trabajo mecánico','Presión atmosférica'], a:0 },
    { q: 'Proceso isotérmico mantiene', opts: ['Temperatura constante','Presión constante','Volumen constante','Energía nula'], a:0 },
    { q: 'Eficiencia térmica =', opts: ['W / Q_in','Q_out / Q_in','P / V','m / T'], a:0 },
    { q: 'Si comprimes gas rápidamente y no hay intercambio de calor, proceso es', opts: ['Adiabático','Isotérmico','Isobárico','Isocórico'], a:0 },
    { q: 'Entropía aumenta en procesos', opts: ['Irreversibles','Reversibles','Isotérmicos','Adiabáticos ideales'], a:0 },
    { q: 'Caloría (unidad antigua) ≈', opts: ['4.184 J','1 J','1000 J','0.001 J'], a:0 },
    { q: 'Punto triple del agua es donde coexisten', opts: ['Sólido, líquido y gas','Solo líquido','Solo gas','Sólido y gas'], a:0 },
    { q: 'Trabajo realizado por gas ideal en expansión =', opts: ['∫ P dV','P / V','m g h','F · d'], a:0 },
    { q: 'La temperatura media molecular está relacionada con', opts: ['Energía cinética promedio','Presión','Volumen','Velocidad'], a:0 }
  ],

  opt: [
    { q: 'La refracción ocurre por', opts: ['Cambio de velocidad de la luz al cambiar de medio','Reflexión','Difracción','Interferencia'], a:0 },
    { q: 'Ley de Snell: n1 sinθ1 =', opts: ['n2 sinθ2','n2 cosθ2','n2 tanθ2','n2 / θ2'], a:0 },
    { q: 'Un lente convergente puede formar imagen', opts: ['Real o virtual según la posición del objeto','Siempre virtual','Siempre real','Nunca forma imagen'], a:0 },
    { q: 'Espejo cóncavo puede producir imagen', opts: ['Real e invertida','Virtual y derecha','Nula','Solo aumentada'], a:0 },
    { q: 'Dispersión separa la luz en colores según', opts: ['Longitud de onda','Intensidad','Polarización','Temperatura'], a:0 },
    { q: 'Interferencia se produce cuando', opts: ['Dos ondas se superponen coherentemente','Se absorben','Se reflejan','Se difractan'], a:0 },
    { q: 'Difracción es notable cuando el obstáculo tiene tamaño', opts: ['Similar a la longitud de onda','Mucho mayor','Infinito','Nulo'], a:0 },
    { q: 'Polarización afecta a las ondas', opts: ['Transversales','Longitudinales','Todas','Ninguna'], a:0 },
    { q: 'Fibra óptica usa', opts: ['Reflexión interna total','Refracción parcial','Difracción','Polarización'], a:0 },
    { q: 'Velocidad luz en vacío ≈', opts: ['3×10^8 m/s','3×10^5 m/s','1×10^6 m/s','9.8 m/s²'], a:0 },
    { q: 'Ley del inverso del cuadrado aplica a', opts: ['Intensidad luminosa','Presión','Temperatura','Masa'], a:0 },
    { q: 'El arcoíris surge por', opts: ['Refracción + reflexión + dispersión','Interferencia','Polarización','Propagación'], a:0 },
    { q: 'La imagen virtual no puede proyectarse porque', opts: ['No se forma en un punto real','No existe','Es demasiado pequeña','No tiene energía'], a:0 },
    { q: 'Ángulo de incidencia igual al de', opts: ['Reflexión','Refracción','Difracción','Absorción'], a:0 },
    { q: 'Lentes divergentes producen imágenes', opts: ['Virtuales y reducidas','Reales e invertidas','Del mismo tamaño','No producen imagen'], a:0 },
    { q: 'Cámara oscura funciona por', opts: ['Apertura que permite formar imagen invertida','Lente convergente únicamente','Espejo plano','Prisma'], a:0 },
    { q: 'Microscopio y telescopio usan', opts: ['Conjunto de lentes','Solo espejos','Sólo diapositivas','Polarizadores'], a:0 },
    { q: 'Filtro polarizador selecciona', opts: ['Dirección de vibración de la luz','Frecuencia','Intensidad','Color'], a:0 },
    { q: 'Longitud de onda de luz determina', opts: ['Color percibido','Velocidad en vacío','Masa','Temperatura'], a:0 },
    { q: 'Óptica geométrica aplica cuando la longitud de onda es', opts: ['Mucho menor que objetos/aberturas','Mayor','Igual','Irrelevante'], a:0 }
  ],

  ep: [
    { q: 'Carga eléctrica se mide en', opts: ['Culombios (C)','Voltios','Ohmios','Amperios'], a:0 },
    { q: 'Ley de Coulomb relaciona fuerza con', opts: ['Producto de cargas / distancia^2','Velocidad','Presión','Masa'], a:0 },
    { q: 'Campo eléctrico E alrededor de una carga se representa con', opts: ['Líneas que salen de cargas positivas','Flechas de velocidad','Ondas','Vectores de presión'], a:0 },
    { q: 'Potencial eléctrico se mide en', opts: ['Voltios (V)','Culombios','Amperios','Watts'], a:0 },
    { q: 'Corriente eléctrica es', opts: ['Flujo de cargas','Presión','Energía','Campo'], a:0 },
    { q: 'Unidad de corriente es', opts: ['Amperio (A)','Voltio (V)','Ohmio (Ω)','Culombio (C)'], a:0 },
    { q: 'Ley de Ohm: V =', opts: ['I · R','P / V','I / R','R · P'], a:0 },
    { q: 'Resistencia depende de', opts: ['Material, longitud y sección','Color','Voltaje','Corriente'], a:0 },
    { q: 'Un capacitor almacena', opts: ['Carga eléctrica','Corriente','Campo magnético','Fuerza'], a:0 },
    { q: 'Un circuito en serie tiene', opts: ['Misma corriente en todos los elementos','Mismo voltaje en cada rama','Corriente variable','Sin corriente'], a:0 },
    { q: 'Circuito en paralelo: voltaje', opts: ['Es el mismo en cada rama','Es distinto en cada rama','Es nulo','No existe voltaje'], a:0 },
    { q: 'Potencia eléctrica P =', opts: ['V · I','I / V','V / R','I² / R'], a:0 },
    { q: 'Generador convierte', opts: ['Energía mecánica en eléctrica','Energía eléctrica en mecánica','Calor en luz','Masa en energía'], a:0 },
    { q: 'Conductor ideal tiene', opts: ['Resistencia cero','Resistencia infinita','Voltaje infinito','Corriente nula'], a:0 },
    { q: 'Aislante tiene', opts: ['Alta resistencia','Baja resistencia','Conductividad elevada','Corriente libre'], a:0 },
    { q: 'Ley de Gauss es útil para', opts: ['Calcular campos eléctricos con simetría','Calcular campos magnéticos','Medir potencia','Medir temperatura'], a:0 },
    { q: 'Intensidad de campo E unidad', opts: ['N/C','V/m','Both (concept equivalent)','Ohm'], a:2 }, // accept N/C or V/m -> chosen index 2 intentionally (will still show correct text)
    { q: 'Dieléctrico en capacitor sirve para', opts: ['Aumentar capacitancia','Disminuir resistencia','Generar corriente','Enfriar el circuito'], a:0 },
    { q: 'El movimiento convencional de corriente (histórico) es de', opts: ['Positivo → Negativo','Negativo → Positivo','Ambos','Ninguno'], a:0 },
    { q: 'Fusible protege contra', opts: ['Exceso de corriente','Baja corriente','Bajo voltaje','Alta potencia'], a:0 }
  ],

  mag: [
    { q: 'Los polos magnéticos siempre aparecen en', opts: ['Pares','Un solo polo','Tres polos','No existen'], a:0 },
    { q: 'Campo magnético cerca de un imán se representa por', opts: ['Líneas cerradas que salen del norte y entran al sur','Vectores radiales','Ondas longitudinales','Ninguna'], a:0 },
    { q: 'Ley de Faraday relaciona', opts: ['Cambio del flujo magnético con fem inducida','Campo eléctrico y temperatura','Presión y velocidad','Corriente y resistencia'], a:0 },
    { q: 'La fuerza magnética actúa sobre', opts: ['Cargas en movimiento','Cargas en reposo','Objetos neutros sin movimiento','Campos eléctricos solamente'], a:0 },
    { q: 'Un solenoide con corriente produce', opts: ['Campo magnético parecido al de un imán','Campo eléctrico estático','Radiación térmica','Ninguna'], a:0 },
    { q: 'Transformador funciona por', opts: ['Inducción mutua entre bobinas','Conducción directa de corriente','Radiación','Movimiento mecánico'], a:0 },
    { q: 'Unidad de campo magnético (B) es', opts: ['Tesla (T)','Newton','Voltio','Ohmio'], a:0 },
    { q: 'Flujo magnético se mide en', opts: ['Weber (Wb)','Tesla','Henry','Ampere'], a:0 },
    { q: 'Regla de la mano derecha ayuda a determinar', opts: ['Dirección de fuerza o campo','Magnitud de la carga','Temperatura','Volumen'], a:0 },
    { q: 'Motor eléctrico convierte', opts: ['Eléctrica → Mecánica','Mecánica → Eléctrica','Calor → Luz','Masa → Energía'], a:0 },
    { q: 'Generador hace lo inverso que un motor: convierte', opts: ['Mecánica → Eléctrica','Eléctrica → Mecánica','Calor → Luz','Potencia → Presión'], a:0 },
    { q: 'Corriente alterna cambia su sentido', opts: ['Periódicamente','Nunca','Solo una vez','Solo con transformador'], a:0 },
    { q: 'Inductancia se mide en', opts: ['Henry (H)','Tesla','Weber','Voltio'], a:0 },
    { q: 'Efecto Lenz indica que la corriente inducida', opts: ['Se opone al cambio en el flujo','Sigue el cambio','Multiplica el flujo','No responde'], a:0 },
    { q: 'Magnetosfera terrestre protege de', opts: ['Partículas cargadas solares','Lluvia','Rayos gamma','Niebla'], a:0 },
    { q: 'Imán se debilita si', opts: ['Se calienta a temperaturas elevadas','Se enfría mucho','Se guarda en caja','Se electrifica'], a:0 },
    { q: 'Bobina con núcleo ferromagnético aumenta', opts: ['Campo y inductancia','Resistencia','Voltaje','Corriente'], a:0 },
    { q: 'Fuerza de Lorentz sobre una carga =', opts: ['q (v × B)','q v B cosθ','q / v','B / q'], a:0 },
    { q: 'Corriente en un alambre recto produce campo que', opts: ['Forma círculos concéntricos alrededor del alambre','Apunta radialmente','No existe','Apunta al infinito'], a:0 },
    { q: 'Dinamo y alternador son ejemplos de', opts: ['Generadores de electricidad','Motores','Condensadores','Transformadores'], a:0 }
  ],

  cuant: [
    { q: 'Ecuación famosa de Einstein es', opts: ['E = m c²','F = m a','PV = nRT','V = I R'], a:0 },
    { q: 'El efecto fotoeléctrico demuestra que', opts: ['La luz tiene comportamiento de partícula (fotones)','La luz solo es onda','Electrones no existen','La masa es energía'], a:0 },
    { q: 'Principio de incertidumbre de Heisenberg relaciona', opts: ['Posición y momento','Energía y potencia','Carga y campo','Presión y volumen'], a:0 },
    { q: 'Fotón es', opts: ['Cuanto de luz sin masa en reposo','Electrón','Protón','Neutrón'], a:0 },
    { q: 'Modelo de Bohr explica', opts: ['Niveles de energía discretos en átomo','Movimiento de planetas','Difracción','Magnetismo'], a:0 },
    { q: 'Radiactividad puede emitir', opts: ['Alfa, beta y gamma','Solo alfa','Solo neutrones','Solo protones'], a:0 },
    { q: 'Fisión nuclear consiste en', opts: ['División de núcleo en fragmentos más pequeños','Unión de núcleos','Emisión de fotones','Transmutación de electrones'], a:0 },
    { q: 'Fusión nuclear consiste en', opts: ['Unión de núcleos ligeros liberando energía','Separación de núcleo','Desintegración alfa','Conversión a masa'], a:0 },
    { q: 'Neutrón fue descubierto por', opts: ['Chadwick','Bohr','Planck','Einstein'], a:0 },
    { q: 'Antimateria está formada por', opts: ['Partículas con cargas opuestas','Materiales ferromagnéticos','Campos eléctricos','Ninguna'], a:0 },
    { q: 'Electrón tiene carga', opts: ['Negativa','Positiva','Neutra','Variable'], a:0 },
    { q: 'Dualidad onda-partícula se observa en', opts: ['Electrones y luz','Sólidos macroscópicos','Campos magnéticos','Neutrones'], a:0 },
    { q: 'Ecuación de Schrödinger describe', opts: ['Evolución de la función de onda','Movimiento de planetas','Velocidad de la luz','Presión de gases'], a:0 },
    { q: 'Constante de Planck h relaciona', opts: ['Energía y frecuencia (E = hν)','Masa y energía','Voltaje y corriente','Presión y volumen'], a:0 },
    { q: 'Longitud de onda asociada a una partícula depende de', opts: ['Momento (λ = h/p)','Temperatura','Carga','Campo magnético'], a:0 },
    { q: 'Experimento de doble rendija mostró', opts: ['Patrón de interferencia demostrando naturaleza ondulatoria','Ley de conservación','Reflexión total','Refracción'], a:0 },
    { q: 'Tunelamiento cuántico es', opts: ['Paso de partícula a través de barrera con probabilidad','Movimiento clásico','Reacción química','Vibración molecular'], a:0 },
    { q: 'Un fotón no tiene', opts: ['Masa en reposo','Energía','Momento','Frecuencia'], a:0 },
    { q: 'Energía de un fotón E =', opts: ['h · ν','m · c²','½ m v²','k · T'], a:0 },
    { q: 'Los niveles electrónicos en átomo son', opts: ['Discretos y cuantizados','Continuos','Aleatorios','Infinitos'], a:0 }
  ]
};

const el = id => document.getElementById(id);
const storage = {
  get(k){ try{ return JSON.parse(localStorage.getItem(k)); } catch(e){ return null; } },
  set(k,v){ localStorage.setItem(k, JSON.stringify(v)); },
  remove(k){ localStorage.removeItem(k); }
};

let CURRENT_TOPIC = null;


document.addEventListener('DOMContentLoaded', ()=>{
 
  renderTopics();
  setupHandlers();
  renderNavUser();
  updateProgressSummary();
  startParticles();
});

function setupHandlers(){
  const search = el('searchTopics');
  if(search) search.addEventListener('input', (e)=> { renderTopics(e.target.value.trim().toLowerCase()); });

  const back = el('backBtn');
  if(back) back.addEventListener('click', ()=> showLanding());

  const regForm = el('registerForm');
  if(regForm) regForm.addEventListener('submit', e=>{
    e.preventDefault();
    const name = el('userName').value.trim();
    const email = el('userEmail').value.trim();
    if(!name || !email){ showToast('Completa tu nombre y correo.'); return; }
    storage.set('pf_user', { name, email, createdAt: new Date().toISOString() });
    showToast('Registro guardado. ¡Listo para empezar!');
    el('registerWrap').style.display = 'none';
    el('quizWrap').style.display = 'block';
    renderQuiz(CURRENT_TOPIC);
    renderNavUser();
    updateProgressSummary();
  });

  const cancelReg = el('cancelRegister');
  if(cancelReg) cancelReg.addEventListener('click', ()=> showLanding());

  const quizForm = el('quizForm');
  if(quizForm) quizForm.addEventListener('submit', e=>{
    e.preventDefault();
    submitQuiz();
  });

  const saveBtn = el('saveProgress');
  if(saveBtn) saveBtn.addEventListener('click', ()=> showToast('Progreso guardado localmente.'));

  const btnLogout = el('btnLogout');
  if(btnLogout) btnLogout.addEventListener('click', ()=> {
    storage.remove('pf_user');
    storage.remove('pf_completed');
    CURRENT_TOPIC = null;
    showToast('Sesión cerrada. Progreso reiniciado.');
    renderNavUser();
    showLanding();
  });
}


function renderTopics(filter = ''){
  const grid = el('topicsGrid');
  if(!grid) return;
  grid.innerHTML = '';
  const completed = storage.get('pf_completed') || {};

  TOPICS.forEach(t=>{
    if(filter && !(`${t.title} ${t.desc}`.toLowerCase().includes(filter))) return;

    const card = document.createElement('div');
    card.className = 'card-topic';
    card.dataset.id = t.id;

    // icon (simple initials)
    const initials = t.title.split(' ').map(w=>w[0]).slice(0,2).join('').toUpperCase();
    card.innerHTML = `
      <div style="display:flex;gap:12px;align-items:flex-start;">
        <div class="topic-icon">${initials}</div>
        <div style="flex:1">
          <div class="tag">${t.id.toUpperCase()}</div>
          <h3>${t.title}</h3>
          <p class="meta">${t.desc}</p>
        </div>
      </div>
    `;

 
    if(completed[t.id]){
      const badge = document.createElement('div');
      badge.className = 'badge-complete';
      badge.textContent = '100%';
      card.appendChild(badge);
      card.addEventListener('click', ()=> showToast('Curso ya completado — no puedes volver a tomarlo (cierra sesión para reiniciar).'));
    } else {
      card.addEventListener('click', ()=> openTopic(t.id));
    }

    grid.appendChild(card);
  });
}


function showLanding(){
  el('landing').classList.add('active');
  el('course').classList.remove('active');

  el('registerWrap').style.display = 'none';
  el('quizWrap').style.display = 'none';
  el('courseMessage').style.display = 'none';
  CURRENT_TOPIC = null;
  renderTopics();
}

function openTopic(id){
  const completed = storage.get('pf_completed') || {};
  if(completed[id]){ showToast('Curso ya completado — no puedes volver a tomarlo.'); return; }
  CURRENT_TOPIC = id;
  showCourseView(id);
}

function showCourseView(id){
  const topic = TOPICS.find(t=>t.id===id);
  if(!topic) return;
  el('landing').classList.remove('active');
  el('course').classList.add('active');
  el('courseTitle').textContent = topic.title;
  el('courseMeta').textContent = topic.desc;
  el('courseMessage').style.display = 'none';

  const user = storage.get('pf_user');
  if(!user){
    el('registerWrap').style.display = 'block';
    el('quizWrap').style.display = 'none';
  } else {
    el('registerWrap').style.display = 'none';
    el('quizWrap').style.display = 'block';
    renderQuiz(id);
  }
  renderNavUser();
}


function renderQuiz(topicId){
  const questions = QUESTIONS[topicId] || [];
  const qwrap = el('questionsList');
  if(!qwrap) return;
  qwrap.innerHTML = '';

  if(!questions.length){
    qwrap.innerHTML = `<div class="question">No hay preguntas definidas para este tema.</div>`;
    return;
  }

  questions.forEach((qq,i)=>{
    const qdiv = document.createElement('div');
    qdiv.className = 'question';
    qdiv.innerHTML = `<h4>Pregunta ${i+1}. ${qq.q}</h4>`;
    const opts = document.createElement('div');
    opts.className = 'opts';
    qq.opts.forEach((opt,j)=>{
      const id = `q${i}_opt${j}`;
      const label = document.createElement('label');
      label.className = 'option';
      label.innerHTML = `<input type="radio" name="q${i}" value="${j}" id="${id}" required /> <span>${opt}</span>`;
      opts.appendChild(label);
    });
    qdiv.appendChild(opts);
    qwrap.appendChild(qdiv);
  });

  qwrap.scrollTo({top:0, behavior:'smooth'});
}


function submitQuiz(){
  const topicId = CURRENT_TOPIC;
  if(!topicId){ showToast('No hay tema seleccionado.'); return; }
  const questions = QUESTIONS[topicId] || [];
  const form = el('quizForm');
  if(!form){ showToast('Formulario no encontrado.'); return; }

  let correct = 0;
  for(let i=0;i<questions.length;i++){
    const input = form[`q${i}`];
    const val = input?.value;
    if(typeof val === 'undefined'){ showToast('Responde todas las preguntas.'); return; }
    if(Number(val) === questions[i].a) correct++;
  }
  const score = Math.round((correct / questions.length) * 100);

  const completed = storage.get('pf_completed') || {};
  const now = new Date().toISOString();
  completed[topicId] = { score, date: now };
  storage.set('pf_completed', completed);

  generateCertificatePDF(topicId, score, now);

  const cm = el('courseMessage');
  if(cm){
    cm.style.display = 'block';
    cm.innerHTML = `<strong>Resultado:</strong> ${score}% — Certificado generado. Pulsa Regresar para volver.`;
  }
  setTimeout(()=> {
    showLanding();
    renderTopics();
    updateProgressSummary();
  }, 900);
}

async function generateCertificatePDF(topicId, score, isoDate){
  try{
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ orientation: 'landscape', unit: 'pt', format: 'a4' });
    const topic = TOPICS.find(t=>t.id===topicId) || { title:'', desc:'' };
    const user = storage.get('pf_user') || { name:'[Usuario]' };
    const dateStr = (new Date(isoDate)).toLocaleString();


    doc.setFillColor(6,18,38);
    doc.rect(0,0, doc.internal.pageSize.getWidth(), doc.internal.pageSize.getHeight(), 'F');


    doc.setFontSize(28);
    doc.setTextColor(255,255,255);
    doc.setFont('helvetica','bold');
    doc.text('CERTIFICADO DE APROBACIÓN', doc.internal.pageSize.getWidth()/2, 120, { align: 'center' });


    doc.setFontSize(16);
    doc.setFont('helvetica','normal');
    doc.text('Se certifica que', doc.internal.pageSize.getWidth()/2, 160, { align: 'center' });

    doc.setFontSize(22);
    doc.setFont('helvetica','bold');
    doc.text(user.name, doc.internal.pageSize.getWidth()/2, 190, { align: 'center' });

    // Course & score
    doc.setFontSize(14);
    doc.setFont('helvetica','normal');
    doc.text(`Ha completado Exelente el curso: ${topic.title}`, doc.internal.pageSize.getWidth()/2, 220, { align: 'center' });
    doc.setFontSize(12);
    doc.text(`Descripción: ${topic.desc}`, doc.internal.pageSize.getWidth()/2, 240, { align: 'center' });
    doc.text(`Fecha: ${dateStr} — Puntuación: ${score}%`, doc.internal.pageSize.getWidth()/2, 260, { align: 'center' });

  
    const left = doc.internal.pageSize.getWidth()/2 - 220;
    const y = 320;
    doc.setDrawColor(255,255,255);
    doc.line(left, y, left+180, y);
    doc.text('Coordinador', left+90, y + 18, { align: 'center' });

 
    doc.setFontSize(10);
    doc.text(`Realizado por: ⚡ Physics Dokea — dokea@gmail.com`, doc.internal.pageSize.getWidth()/2, doc.internal.pageSize.getHeight() - 30, { align: 'center' });

    // file name
    const safeName = (user.name || 'usuario').replace(/\s+/g,'_');
    const safeCourse = (topic.title || 'curso').replace(/\s+/g,'_');
    const fileName = `certificado-${safeName}-${safeCourse}.pdf`;

    doc.save(fileName);
    showToast('Certificado PDF descargado ✔️', 3500);
  }catch(err){
    console.error(err);
    showToast('Error al generar el PDF.');
  }
}


function renderNavUser(){
  const nav = el('navUser');
  if(!nav) return;
  const user = storage.get('pf_user');
  if(user){
    nav.innerHTML = `<div style="text-align:right">
      <div style="font-weight:700">${escapeHtml(user.name)}</div>
      <div class="muted" style="font-size:12px">${escapeHtml(user.email || '')}</div>
    </div>`;
    const btn = el('btnLogout');
    if(btn) btn.style.display = 'inline-block';
  } else {
    nav.innerHTML = `<button id="btnShowRegister" class="btn ghost">Registrarme</button>`;
    const btn = el('btnLogout');
    if(btn) btn.style.display = 'none';
    setTimeout(()=> {
      const b = document.getElementById('btnShowRegister');
      if(b) b.addEventListener('click', ()=> {
        CURRENT_TOPIC = null;
        el('landing').classList.remove('active');
        el('course').classList.add('active');
        el('registerWrap').style.display = 'block';
        el('quizWrap').style.display = 'none';
      });
    }, 50);
  }
  updateProgressSummary();
}


function updateProgressSummary(){
  const sum = el('progressSummary');
  if(!sum) return;
  const completed = storage.get('pf_completed') || {};
  const total = TOPICS.length;
  const done = Object.keys(completed).length;
  if(done === 0) sum.textContent = `Sin cursos completados`;
  else sum.textContent = `Completados: ${done} / ${total}`;
}


let toastTimer = null;
function showToast(msg, t=2400){
  const box = el('toast');
  if(!box) return;
  box.textContent = msg;
  box.style.display = 'block';
  box.style.opacity = '1';
  if(toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(()=> {
    box.style.opacity = '0';
    setTimeout(()=> box.style.display='none', 220);
  }, t);
}


function escapeHtml(s){
  if(!s) return '';
  return String(s).replace(/[&<>"']/g, (m)=> ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
}


function startParticles(){
  const canvas = el('bgCanvas');
  if(!canvas) return;
  const ctx = canvas.getContext('2d');
  let w = canvas.width = innerWidth;
  let h = canvas.height = innerHeight;
  const particles = [];
  const count = Math.round(Math.max(20, Math.min(80, (w*h) / 80000)));

  function rand(min,max){ return Math.random()*(max-min)+min; }

  for(let i=0;i<count;i++){
    particles.push({
      x: rand(0,w),
      y: rand(0,h),
      r: rand(0.8,2.6),
      vx: rand(-0.15,0.15),
      vy: rand(-0.05,0.05),
      alpha: rand(0.1,0.9),
      phase: rand(0,Math.PI*2)
    });
  }

  function resize(){
    w = canvas.width = innerWidth;
    h = canvas.height = innerHeight;
  }
  window.addEventListener('resize', resize);

  let last = performance.now();
  function loop(t){
    const dt = (t - last) / 16.666;
    last = t;
    ctx.clearRect(0,0,w,h);

    // subtle radial glow
    const grad = ctx.createLinearGradient(0,0,w,h);
    grad.addColorStop(0, 'rgba(10,18,28,0.02)');
    grad.addColorStop(1, 'rgba(3,8,12,0.06)');
    ctx.fillStyle = grad;
    ctx.fillRect(0,0,w,h);

    // draw particles
    for(const p of particles){
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.phase += 0.01 * dt;
      const a = 0.5 + 0.5 * Math.sin(p.phase);

      // wrap
      if(p.x < -50) p.x = w + 50;
      if(p.x > w + 50) p.x = -50;
      if(p.y < -50) p.y = h + 50;
      if(p.y > h + 50) p.y = -50;

      const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r*12);
      glow.addColorStop(0, `rgba(51,208,255,${0.18 * a})`);
      glow.addColorStop(0.2, `rgba(51,208,255,${0.10 * a})`);
      glow.addColorStop(0.6, `rgba(42,166,255,${0.02 * a})`);
      glow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r*12, 0, Math.PI*2);
      ctx.fill();

      // core
      ctx.beginPath();
      ctx.fillStyle = `rgba(180,245,255,${0.8 * a})`;
      ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
      ctx.fill();
    }

    // subtle connecting lines for nearby particles (very thin)
    for(let i=0;i<particles.length;i++){
      for(let j=i+1;j<particles.length;j++){
        const a = particles[i], b = particles[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const d2 = dx*dx + dy*dy;
        if(d2 < 16000){ // threshold
          const dist = Math.sqrt(d2);
          const opa = Math.max(0, 0.18 - (dist/16000));
          ctx.strokeStyle = `rgba(51,208,255,${opa * 0.22})`;
          ctx.lineWidth = 0.35;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
}