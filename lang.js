// The site in two languages. The page is written in English; this list holds the German text for each piece.
// To change a German text, edit the right side. If you change an English text in index.html, change the left side here too.
const GERMAN = {
// Menu and intro
"Who builds these robots?": "Wer baut diese Roboter?",
"Projects": "Projekte",
"Experience": "Erfahrung",
"Skills": "Skills",
"About": "Über mich",
"Contact": "Kontakt",
"Sections": "Bereiche",
"Language": "Sprache",
"Dark theme": "Dunkles Design",
"Switch between light and dark": "Zwischen hell und dunkel wechseln",
"In the dark, a small 3D figure of Aaditya hands letters to a UR10 robot arm, which sets them on two shelves. The figure jumps to put up the last letter. The lights come up, the letters spell Aaditya Auti, and the figure waves.": "Im Dunkeln reicht eine kleine 3D-Figur von Aaditya einem UR10-Roboterarm Buchstaben, die er auf zwei Regalböden stellt. Den letzten Buchstaben setzt die Figur mit einem Sprung selbst. Das Licht geht an, die Buchstaben ergeben Aaditya Auti, und die Figur winkt.",
"I build robots that work alongside people": "Ich baue Roboter, die mit Menschen zusammenarbeiten",
"I'm a robotics engineer working with cobots and mobile robots, and now moving into humanoids. I'm also an M.Sc. student in Automation and Robotics at TU Dortmund. I take motion planning, perception and navigation from simulation onto real hardware.": "Ich entwickle Cobots und mobile Roboter und steige gerade in die humanoide Robotik ein. Außerdem studiere ich im Master Automation and Robotics an der TU Dortmund. Ich bringe Bewegungsplanung, Wahrnehmung und Navigation aus der Simulation auf echte Hardware.",
"Download CV": "Lebenslauf herunterladen",

// Project list
"All projects": "Alle Projekte",
"Two cobots that sort parcels": "Zwei Cobots, die Pakete sortieren",
"Autonomous navigation, simulation to real robot": "Autonome Navigation, von der Simulation zum echten Roboter",
"Restaurant serving robot": "Servierroboter fürs Restaurant",
"Bayesian optimization for bioreactors": "Bayessche Optimierung für Bioreaktoren",
"Home automation through augmented reality": "Haussteuerung mit Augmented Reality",
"Reactive obstacle avoidance": "Reaktive Hindernisvermeidung",
"SLAM navigation on a small robot": "SLAM-Navigation auf einem kleinen Roboter",
"Flocking simulation": "Schwarmsimulation",
"Guide robot": "Guide-Roboter",
"Smart lab security system": "Sicherheitssystem für ein Labor",
"Face mask detection": "Maskenerkennung",
"RoboCon competition robots": "Wettbewerbsroboter für RoboCon",
"QR code and barcode scanner": "QR- und Barcode-Scanner",
"Turtlesim shapes in ROS": "Turtlesim-Formen in ROS",
"Differential drive robot design": "Konstruktion eines Roboters mit Differentialantrieb",
"Seven Arduino builds": "Sieben Arduino-Projekte",

// Words used in several places
"Code": "Code",
"Video": "Video",
"Pause": "Pause",
"Play": "Abspielen",
"Control:": "Steuerung:",
"Simulation:": "Simulation:",
"Mapping:": "Kartierung:",
"Localisation:": "Lokalisierung:",
"Hardware:": "Hardware:",
"Result:": "Ergebnis:",
"Speed:": "Geschwindigkeit:",
"Code and report": "Code und Bericht",
"Report and circuit": "Bericht und Schaltung",

// Two cobots
"Vargikaran Bots, e-Yantra, Feb to Sept 2024": "Vargikaran Bots, e-Yantra, Feb. bis Sept. 2024",
"A pick-and-place cell for warehouse sorting with two UR5 arms.": "Eine Pick-and-place-Zelle mit zwei UR5-Armen für die Sortierung im Lager.",
"Motion:": "Bewegung:",
"both arms are planned with MoveIt, from the grasp on the belt to the drop.": "MoveIt plant beide Arme, vom Greifen auf dem Band bis zum Ablegen.",
"Vision:": "Bildverarbeitung:",
"OpenCV reads colours and QR codes on the moving belt in real time and sorts more than five package categories.": "OpenCV erkennt Farben und QR-Codes auf dem laufenden Band in Echtzeit und sortiert mehr als fünf Paketarten.",
"runs on a Raspberry Pi, with an RPLiDAR to sense the surroundings.": "läuft auf einem Raspberry Pi, ein RPLiDAR erfasst die Umgebung.",
"Delivery:": "Übergabe:",
"each handoff sends a confirmation email with a live location tag.": "Bei jeder Übergabe geht eine Bestätigung per E-Mail raus, mit aktuellem Standort.",
"Two robot arms pick blue and tan parcels off a moving conveyor and drop them into matching bins": "Zwei Roboterarme nehmen blaue und beige Pakete von einem laufenden Förderband und legen sie in die passenden Behälter",
"3D simulation of the cell. Each arm sorts one colour.": "3D-Simulation der Zelle. Jeder Arm sortiert eine Farbe.",

// Autonomous navigation
"Autonomous navigation, from simulation to a real robot": "Autonome Navigation, von der Simulation zum echten Roboter",
"TU Dortmund lab, June to July 2026": "Labor an der TU Dortmund, Juni bis Juli 2026",
"A complete ROS 2 navigation stack for TurtleBot3, moved from Gazebo to a physical robot with a Raspberry Pi and an RPLiDAR.": "Ein vollständiger ROS-2-Navigationsstack für den TurtleBot3, von Gazebo auf einen echten Roboter mit Raspberry Pi und RPLiDAR übertragen.",
"point cloud mapping with NDT scan matching, from sensor input to a map the robot can drive on.": "Punktwolken mit NDT-Scan-Matching, vom Sensorsignal bis zur befahrbaren Karte.",
"AMCL and TF2 frames, checked in simulation and on the real robot.": "AMCL und TF2-Frames, geprüft in der Simulation und auf dem echten Roboter.",
"Global planning:": "Globale Planung:",
"RRT and PRM on the lab map, with a 15 cm safety margin around walls, followed by path smoothing.": "RRT und PRM auf der Laborkarte, mit 15 cm Sicherheitsabstand zu den Wänden und anschließender Glättung des Pfads.",
"Local planning:": "Lokale Planung:",
"a TEB planner follows the path five times a second and keeps 10 cm away from obstacles.": "Ein TEB-Planer folgt dem Pfad mit fünf Aktualisierungen pro Sekunde und hält 10 cm Abstand zu Hindernissen.",
"Software:": "Software:",
"Nav2 action clients, publishers and subscribers, built with CMake and colcon. MATLAB plans the path and sends the commands.": "Nav2-Action-Clients, Publisher und Subscriber, gebaut mit CMake und colcon. MATLAB plant den Pfad und sendet die Befehle.",
"On hardware:": "Auf der Hardware:",
"I wired and calibrated the sensors, set up remote monitoring over SSH, and fixed sim time, TF timestamp and spawn timing faults.": "Ich habe die Sensoren verkabelt und kalibriert, die Fernüberwachung über SSH eingerichtet und Fehler bei Simulationszeit, TF-Zeitstempeln und Startreihenfolge behoben.",
"Map of a robot lab. A robot plans a path around the walls and drives to a goal.": "Karte eines Robotiklabors. Ein Roboter plant einen Pfad um die Wände und fährt zum Ziel.",
"Planner": "Planer",
"New goal": "Neues Ziel",
"Tap the floor to send the robot there. This is the lab map from the project, with small browser versions of both planners.": "Tippen Sie auf den Boden, um den Roboter dorthin zu schicken. Das ist die Laborkarte aus dem Projekt, mit kleinen Browserversionen beider Planer.",
"Goal reached. {0} used {1} nodes for a {2} m path.": "Ziel erreicht. {0} brauchte {1} Knoten für einen Pfad von {2} m.",
"Path found. {0} used {1} nodes for a {2} m path.": "Pfad gefunden. {0} brauchte {1} Knoten für einen Pfad von {2} m.",
"No path found this time. Try another goal.": "Diesmal wurde kein Pfad gefunden. Versuchen Sie ein anderes Ziel.",
"Planning a path…": "Pfad wird geplant …",

// Serving robot
"Serving robot with three lit trays and a friendly face in a small restaurant": "Servierroboter mit drei beleuchteten Tabletts und freundlichem Gesicht in einem kleinen Restaurant",
"Tap a table to order.": "Tippen Sie auf einen Tisch, um zu bestellen.",
"Order for table": "Bestellen für Tisch",
"Table 1": "Tisch 1",
"Table 2": "Tisch 2",
"Table 3": "Tisch 3",
"Table 4": "Tisch 4",
"Close-up": "Zoom",
"Table {0} is on the list.": "Tisch {0} steht auf der Liste.",
"Tables {0} and {1} ordered. Loading the trays.": "Tisch {0} und {1} haben bestellt. Die Tabletts werden beladen.",
"Tables {0}, {1} and {2} ordered. Loading the trays.": "Tisch {0}, {1} und {2} haben bestellt. Die Tabletts werden beladen.",
"Table {0} ordered. Loading the tray.": "Tisch {0} hat bestellt. Das Tablett wird beladen.",
"Driving to table {0}.": "Fahrt zu Tisch {0}.",
"Table {0}, your order is here.": "Tisch {0}, Ihre Bestellung ist da.",
"Next stop, table {0}.": "Nächster Halt: Tisch {0}.",
"Back to the kitchen.": "Zurück zur Küche.",
"Tap a table and the robot plans a path, drives there and serves. The pale area is what its lidar sees. This is a new 3D design for this page, not the original robot.": "Tippen Sie auf einen Tisch: Der Roboter plant einen Weg, fährt hin und serviert. Die helle Fläche zeigt, was sein Lidar sieht. Das ist ein neues 3D-Design für diese Seite, nicht der Originalroboter.",
"A robot that serves restaurant tables": "Ein Roboter, der im Restaurant serviert",
"ROS Mentorship Program, Rigbetel Labs, June 2021 to July 2023": "ROS Mentorship Program, Rigbetel Labs, Juni 2021 bis Juli 2023",
"A food-serving AGV that I designed end to end and that drives from table to table on its own.": "Ein fahrerloser Servierroboter, den ich von Anfang bis Ende entworfen habe und der selbstständig von Tisch zu Tisch fährt.",
"Mechanics:": "Mechanik:",
"the full 3D design of the robot.": "die komplette 3D-Konstruktion des Roboters.",
"Electronics:": "Elektronik:",
"built around a Raspberry Pi, an RPLiDAR and a Cytron MD10 motor driver.": "aufgebaut um einen Raspberry Pi, einen RPLiDAR und einen Cytron-MD10-Motortreiber.",
"Navigation:": "Navigation:",
"SLAM to map the room and AMCL to localise, running on the real robot.": "SLAM kartiert den Raum, AMCL lokalisiert den Roboter. Beides läuft auf dem echten Roboter.",
"Training:": "Weiterbildung:",
"made during the ROS Mentorship Program at Rigbetel Labs in Pune, which I completed with a certificate.": "entstanden im ROS Mentorship Program bei Rigbetel Labs in Pune, das ich mit Zertifikat abgeschlossen habe.",

// Bayesian optimization
"49% more yield with Bayesian optimization": "49 % mehr Ertrag mit Bayesscher Optimierung",
"MultiscaleBO, Apr to July 2026": "MultiscaleBO, Apr. bis Juli 2026",
"Yield: Bayesian optimization 20.9 milligrams per litre, Latin hypercube sampling 14.0": "Ertrag: Bayessche Optimierung 20,9 Milligramm pro Liter, Latin Hypercube Sampling 14,0",
"Bayesian optimization": "Bayessche Optimierung",
"Latin hypercube sampling (baseline)": "Latin Hypercube Sampling (Vergleichswert)",
"20.9 mg/L": "20,9 mg/L",
"14.0 mg/L": "14,0 mg/L",
"Which experiment should a lab run next when each one is expensive? This Python pipeline decides.": "Welches Experiment sollte ein Labor als Nächstes machen, wenn jedes teuer ist? Diese Python-Pipeline entscheidet.",
"Loop:": "Ablauf:",
"it queries noisy virtual bioreactors, updates a surrogate model and picks the next experiment.": "Sie fragt verrauschte virtuelle Bioreaktoren ab, aktualisiert ein Ersatzmodell und wählt das nächste Experiment.",
"Limit:": "Grenze:",
"only a fixed number of evaluations is allowed.": "Es ist nur eine feste Zahl von Auswertungen erlaubt.",
"20.9 against 14.0 mg/L for the Latin hypercube baseline, about 49% more yield.": "20,9 statt 14,0 mg/L beim Vergleich mit Latin Hypercube Sampling, also rund 49 % mehr Ertrag.",
"Report:": "Bericht:",
"method and results written up in IEEE format.": "Methode und Ergebnisse im IEEE-Format dokumentiert.",
"Python, Bayesian optimization, surrogate modelling": "Python, Bayessche Optimierung, Ersatzmodelle",

// Home automation
"Published in IJIRT, 2022": "Veröffentlicht im IJIRT, 2022",
"A phone switches the appliances in a room through an augmented reality interface.": "Ein Smartphone schaltet die Geräte in einem Raum über eine Augmented-Reality-Oberfläche.",
"an ESP-32 switches four relays, one for each appliance.": "Ein ESP-32 schaltet vier Relais, eines pro Gerät.",
"Three ways to switch:": "Drei Wege zum Schalten:",
"the AR interface, the Blynk phone app, or normal wall switches.": "die AR-Oberfläche, die Blynk-App oder normale Wandschalter.",
"Connection:": "Verbindung:",
"MQTT over Wi-Fi. The phone shows the state of every relay.": "MQTT über WLAN. Das Smartphone zeigt den Zustand jedes Relais.",
"Door lock:": "Türschloss:",
"an R305 fingerprint sensor.": "ein R305-Fingerabdrucksensor.",
"I designed the board in EasyEDA, from schematic to lab prototype, with SPI, I2C and UART peripherals.": "Die Platine habe ich in EasyEDA entworfen, vom Schaltplan bis zum Laborprototyp, mit SPI-, I2C- und UART-Peripherie.",
"ESP-32, MQTT, Blynk, augmented reality, EasyEDA": "ESP-32, MQTT, Blynk, Augmented Reality, EasyEDA",
"Read the paper": "Zum Paper (englisch)",

// Obstacle avoidance
"Speed against distance to the nearest obstacle: full speed beyond 50 centimetres, slowing down below that, standing still under 15 centimetres": "Geschwindigkeit nach Abstand zum nächsten Hindernis: volle Fahrt ab 50 Zentimetern, darunter langsamer, Stillstand unter 15 Zentimetern",
"Speed": "Geschwindigkeit",
"Stop": "Stopp",
"Slow down": "Bremsen",
"Full speed": "Volle Fahrt",
"Distance to the nearest obstacle": "Abstand zum nächsten Hindernis",
"The speed rule, with the values from the code": "Die Geschwindigkeitsregel mit den Werten aus dem Code",
"TurtleBot3 in simulation, 2026": "TurtleBot3 in der Simulation, 2026",
"The robot drives without a map and reacts to what its laser scanner sees.": "Der Roboter fährt ohne Karte und reagiert auf das, was sein Laserscanner sieht.",
"Two state machines": "Zwei Zustandsautomaten",
"run side by side, one for speed and one for steering, ten times a second.": "laufen parallel, einer für die Geschwindigkeit und einer für die Lenkung, zehnmal pro Sekunde.",
"slows down from 50 cm and stops at 15 cm. Top speed is 0.18 m/s.": "bremst ab 50 cm und hält bei 15 cm an. Höchstgeschwindigkeit 0,18 m/s.",
"Steering:": "Lenkung:",
"turns away from the nearest obstacle, at full turn rate from 25 cm.": "dreht vom nächsten Hindernis weg, ab 25 cm mit voller Drehrate.",
"No dithering:": "Kein Zögern:",
"the robot finishes a turn before it chooses again, so it does not swing left and right in tight corners.": "Der Roboter beendet eine Drehung, bevor er neu entscheidet. So pendelt er in engen Ecken nicht hin und her.",
"Also inside:": "Auch dabei:",
"driving to waypoints with a Nav2 action client.": "Fahrt zu Wegpunkten mit einem Nav2-Action-Client.",

// Small SLAM robot
"Small white robot with two large black wheels and a round lidar on top": "Kleiner weißer Roboter mit zwei großen schwarzen Rädern und einem runden Lidar obendrauf",
"Rendered from my CAD model": "Gerendert aus meinem CAD-Modell",
"A robot 17 cm wide that maps a room in Gazebo, finds itself on the map and drives to any point you click.": "Ein 17 cm breiter Roboter, der in Gazebo einen Raum kartiert, sich auf der Karte findet und zu jedem angeklickten Punkt fährt.",
"Robot:": "Roboter:",
"my own CAD model, turned into a ROS model with two driven wheels, a caster and a 360 degree lidar.": "mein eigenes CAD-Modell, umgesetzt als ROS-Modell mit zwei Antriebsrädern, einem Stützrad und einem 360-Grad-Lidar.",
"gmapping with 80 particles and a 5 cm grid.": "gmapping mit 80 Partikeln und einem 5-cm-Raster.",
"Driving:": "Fahren:",
"move_base with the DWA local planner, up to 0.22 m/s, stopping within 5 cm of the goal.": "move_base mit dem lokalen Planer DWA, bis zu 0,22 m/s, Halt höchstens 5 cm vom Ziel entfernt.",

// Flocking
"Fifty small arrows move in groups and scatter when a larger copper arrow, the predator, comes close": "Fünfzig kleine Pfeile bewegen sich in Gruppen und weichen aus, wenn ein größerer kupferfarbener Pfeil, der Räuber, näher kommt",
"Live, with my MATLAB rules. The copper arrow hunts.": "Live, mit meinen MATLAB-Regeln. Der kupferfarbene Pfeil jagt.",
"A swarm without a leader. Together the agents move like a flock of birds.": "Ein Schwarm ohne Anführer. Gemeinsam bewegen sich die Agenten wie ein Vogelschwarm.",
"Three rules:": "Drei Regeln:",
"keep a distance, match the direction of your neighbours, stay with the group.": "Abstand halten, die Richtung der Nachbarn übernehmen, bei der Gruppe bleiben.",
"Local view:": "Lokale Sicht:",
"each of the 50 agents sees only its neighbours within 15 units, in a world of 100 by 100.": "Jeder der 50 Agenten sieht nur Nachbarn im Umkreis von 15 Einheiten, in einer Welt von 100 mal 100.",
"Predator:": "Räuber:",
"slightly faster than the flock. The group splits around it and joins again afterwards.": "etwas schneller als der Schwarm. Die Gruppe teilt sich vor ihm und findet danach wieder zusammen.",
"starting from random positions, stable groups form within about 50 steps.": "Aus zufälligen Startpositionen bilden sich in etwa 50 Schritten stabile Gruppen.",
"MATLAB, multi-agent simulation": "MATLAB, Multiagentensimulation",

// Guide robot
"Tall white robot on four wheels with a tablet on top and a lidar near the base": "Hoher weißer Roboter auf vier Rädern mit einem Tablet oben und einem Lidar nahe am Boden",
"My CAD model. Drag to turn it.": "Mein CAD-Modell. Zum Drehen ziehen.",
"A one metre tall robot on four wheels, with a tablet on top.": "Ein ein Meter hoher Roboter auf vier Rädern, mit einem Tablet obendrauf.",
"Design:": "Konstruktion:",
"a base with four motors and a battery, a stand for the tablet, and mounts for a lidar, a camera and a Raspberry Pi.": "eine Basis mit vier Motoren und Akku, ein Ständer für das Tablet und Halterungen für Lidar, Kamera und Raspberry Pi.",
"I turned the 3D design into a ROS model that drives in Gazebo with a differential drive controller.": "Aus der 3D-Konstruktion habe ich ein ROS-Modell gemacht, das in Gazebo mit einem Differentialantrieb-Regler fährt.",
"Details:": "Details:",
"the wheels, the lidar and the hinged cover plate move as separate joints.": "Räder, Lidar und die klappbare Abdeckung bewegen sich als eigene Gelenke.",

// Smart lab
"Circuit diagram with a display, sensors, a solenoid lock and four relays": "Schaltplan mit Display, Sensoren, Magnetschloss und vier Relais",
"Circuit diagram": "Schaltplan",
"Diploma project at Thakur Polytechnic, Mumbai, team of four, 2018 to 2019": "Diploma-Projekt am Thakur Polytechnic, Mumbai, Viererteam, 2018 bis 2019",
"A door and light controller for a college laboratory.": "Eine Tür- und Lichtsteuerung für ein Hochschullabor.",
"Door:": "Tür:",
"an R305 fingerprint sensor opens a solenoid lock.": "Ein R305-Fingerabdrucksensor öffnet ein Magnetschloss.",
"People counter:": "Personenzähler:",
"two infrared sensors count who enters, and an LCD shows the number.": "Zwei Infrarotsensoren zählen, wer eintritt, und ein LCD zeigt die Zahl.",
"Light:": "Licht:",
"a motion sensor switches it through a relay, which saves power.": "Ein Bewegungsmelder schaltet es über ein Relais und spart so Strom.",
"Messages:": "Nachrichten:",
"a SIM800L GSM module sends text messages to one or more phones.": "Ein GSM-Modul SIM800L schickt SMS an ein oder mehrere Telefone.",
"Power cut:": "Stromausfall:",
"a backup supply takes over by itself.": "Eine Notversorgung übernimmt automatisch.",
"Arduino Uno, R305, SIM800L, relays, C++": "Arduino Uno, R305, SIM800L, Relais, C++",

// Face masks
"Training curves over 20 epochs. Test accuracy ends at about 0.91.": "Trainingskurven über 20 Epochen. Die Testgenauigkeit endet bei etwa 0,91.",
"Training curves from the project": "Trainingskurven aus dem Projekt",
"Finds faces in a live camera picture and shows whether each person wears a mask.": "Findet Gesichter im Live-Kamerabild und zeigt, ob jede Person eine Maske trägt.",
"Two steps:": "Zwei Schritte:",
"one network finds the faces, a second one decides mask or no mask.": "Ein Netz findet die Gesichter, ein zweites entscheidet: Maske oder keine Maske.",
"Classifier:": "Klassifikator:",
"MobileNetV2, pretrained on ImageNet, with a new final part trained for this task.": "MobileNetV2, vortrainiert auf ImageNet, mit neuen letzten Schichten, trainiert für diese Aufgabe.",
"Data:": "Daten:",
"about 3,800 photos, half with masks and half without, 20% kept for testing.": "rund 3.800 Fotos, je zur Hälfte mit und ohne Maske, davon 20 % zum Testen.",
"about 91% accuracy on the test photos after 20 epochs.": "rund 91 % Genauigkeit auf den Testfotos nach 20 Epochen.",

// RoboCon
"RGIT Robotics Club, 2020 to 2022": "RGIT Robotics Club, 2020 bis 2022",
"As head of electronics I led the electrical engineering of the club’s competition robots.": "In der Leitung des Elektronikteams war ich für die Elektrotechnik der Wettbewerbsroboter des Clubs verantwortlich.",
"My part:": "Mein Anteil:",
"PCB layouts, power management and battery distribution, built for the high stress of competition.": "Platinenlayouts, Energiemanagement und Akkuverteilung, ausgelegt für die hohe Belastung im Wettbewerb.",
"Method:": "Vorgehen:",
"I simulated the custom boards before we built them.": "Ich habe die eigenen Platinen simuliert, bevor wir sie gebaut haben.",
"Results:": "Ergebnisse:",
"All India Ranks 8 and 13 in the design and fabrication stages at RoboCon 2021 and 2022.": "Plätze 8 und 13 in ganz Indien in den Phasen Entwurf und Fertigung bei RoboCon 2021 und 2022.",
"Other events:": "Weitere Wettbewerbe:",
"national and international competitions, including Cozmo Clench at IIT Bombay.": "nationale und internationale Wettbewerbe, darunter Cozmo Clench am IIT Bombay.",
"PCB design, power distribution, team lead": "Platinendesign, Energieverteilung, Teamleitung",

// QR scanner
"University of Mumbai, team of four, 2021": "University of Mumbai, Viererteam, 2021",
"Reads QR codes and barcodes from a live camera.": "Liest QR-Codes und Barcodes aus einem Live-Kamerabild.",
"Reading:": "Lesen:",
"decodes every code in the picture, frame by frame.": "entschlüsselt jeden Code im Bild, Bild für Bild.",
"Display:": "Anzeige:",
"draws a box around each code and writes its content next to it.": "zeichnet einen Rahmen um jeden Code und schreibt den Inhalt daneben.",
"Storage:": "Speicherung:",
"saves the content to a text file.": "speichert den Inhalt in einer Textdatei.",

// Turtlesim and Fusion
"ROS Mentorship Program, 2021": "ROS Mentorship Program, 2021",
"Four simulated turtles draw four shapes at the same time.": "Vier simulierte Schildkröten zeichnen gleichzeitig vier Formen.",
"Nodes:": "Nodes:",
"one Python script each for a rectangle, a square, a triangle and a star.": "je ein Python-Skript für Rechteck, Quadrat, Dreieck und Stern.",
"every script sends velocity commands to its own turtle.": "Jedes Skript sendet Geschwindigkeitsbefehle an seine eigene Schildkröte.",
"Start:": "Start:",
"one launch file opens all four simulations in separate namespaces.": "Eine Launch-Datei öffnet alle vier Simulationen in getrennten Namespaces.",
"ROS, Python, launch files": "ROS, Python, Launch-Dateien",
"Mechanical design": "Mechanische Konstruktion",
"A mobile robot with two driven wheels, designed in Fusion 360. The ten second video shows the model.": "Ein mobiler Roboter mit zwei Antriebsrädern, konstruiert in Fusion 360. Das zehn Sekunden lange Video zeigt das Modell.",

// Arduino builds
"2020, designed and simulated in Tinkercad, programmed in C++": "2020, entworfen und simuliert in Tinkercad, programmiert in C++",
"Arduino wired to a keypad, a servo and a display": "Arduino, verbunden mit Tastenfeld, Servo und Display",
"Door lock": "Türschloss",
"Type a four-digit code on a keypad and a servo opens the lock. An LCD and two LEDs show locked or unlocked, and the star or hash key locks it again.": "Nach Eingabe eines vierstelligen Codes öffnet ein Servo das Schloss. Ein LCD und zwei LEDs zeigen, ob es offen oder zu ist. Die Stern- oder Rautetaste verriegelt es wieder.",
"Code for the door lock": "Code für das Türschloss",
"Arduino with a gas sensor, three LEDs and a buzzer": "Arduino mit Gassensor, drei LEDs und Summer",
"Gas alarm": "Gasalarm",
"An MQ-9 sensor measures gas in the air. A green, an orange and a red LED show the level, and a buzzer sounds at the highest one.": "Ein MQ-9-Sensor misst Gas in der Luft. Eine grüne, eine orange und eine rote LED zeigen die Stufe, bei der höchsten ertönt ein Summer.",
"Code for the gas alarm": "Code für den Gasalarm",
"Arduino with a motion sensor, a buzzer and a display": "Arduino mit Bewegungsmelder, Summer und Display",
"Motion alarm": "Bewegungsalarm",
"An infrared sensor notices when someone enters. The buzzer sounds and the LCD changes from “all clear” to a warning.": "Ein Infrarotsensor merkt, wenn jemand hereinkommt. Der Summer ertönt, und das LCD wechselt von „alles in Ordnung“ zu einer Warnung.",
"Code for the motion alarm": "Code für den Bewegungsalarm",
"Arduino with an ultrasonic sensor and a display": "Arduino mit Ultraschallsensor und Display",
"Distance meter": "Entfernungsmesser",
"An HC-SR04 ultrasonic sensor times the echo, and the LCD shows the distance in centimetres, four times a second.": "Ein Ultraschallsensor HC-SR04 misst die Laufzeit des Echos, und das LCD zeigt viermal pro Sekunde die Entfernung in Zentimetern.",
"Code for the distance meter": "Code für den Entfernungsmesser",
"Arduino with a temperature sensor and a display": "Arduino mit Temperatursensor und Display",
"Thermometer": "Thermometer",
"Reads an analogue TMP36 sensor, converts the voltage to degrees Celsius and shows it on an LCD twice a second.": "Liest einen analogen TMP36-Sensor, rechnet die Spannung in Grad Celsius um und zeigt sie zweimal pro Sekunde auf einem LCD.",
"Code for the thermometer": "Code für das Thermometer",
"Arduino with a tilt switch and an LED": "Arduino mit Neigungsschalter und LED",
"Tilt sensor": "Neigungssensor",
"A tilt switch triggers a hardware interrupt, which lights an LED for one second.": "Ein Neigungsschalter löst einen Hardware-Interrupt aus, der eine LED eine Sekunde lang leuchten lässt.",
"Code for the tilt sensor": "Code für den Neigungssensor",
"Arduino with a keypad, a buzzer and a display": "Arduino mit Tastenfeld, Summer und Display",
"Maths quiz": "Mathe-Quiz",
"A game for school students. It shuffles 20 questions, gives ten seconds for each answer on a keypad, and keeps the best score after switching off.": "Ein Spiel für Schulkinder. Es mischt 20 Fragen, gibt pro Antwort zehn Sekunden Zeit am Tastenfeld und merkt sich die Bestleistung auch nach dem Ausschalten.",
"Code for the maths quiz": "Code für das Mathe-Quiz",

// Experience
"Experience and education": "Erfahrung und Ausbildung",
"Since Oct 2025": "Seit Okt. 2025",
"M.Sc. Automation and Robotics": "M.Sc. Automation and Robotics",
"Automated driving, machine learning methods for engineers, scientific programming in MATLAB, process control lab.": "Automatisiertes Fahren, Methoden des maschinellen Lernens für die Ingenieurwissenschaften, wissenschaftliches Programmieren in MATLAB, Praktikum Prozessregelung.",
"Oct 2022 to Sept 2025": "Okt. 2022 bis Sept. 2025",
"Oracle Database Administrator": "Oracle-Datenbankadministration",
"Kept databases stable for more than 150 users at peak load. Automated health checks, month-end refreshes and cloud console tasks, which cut the effort by 80%. Built pipelines that find and correct data differences between development and production.": "Datenbanken für mehr als 150 Personen auch bei Spitzenlast stabil gehalten. Systemprüfungen, Monatsabschluss-Aktualisierungen und Aufgaben in der Cloud-Konsole automatisiert und den Aufwand so um 80 % gesenkt. Pipelines gebaut, die Datenabweichungen zwischen Entwicklung und Produktion finden und korrigieren.",
"Until Aug 2022": "Bis Aug. 2022",
"Technical Coordinator, part-time": "Technische Koordination, Teilzeit",
"Designed, built and tested electronics for four-wheeled robots over more than three development cycles, including multi-layer PCBs. Scripted firmware setup and regression tests, which cut manual test time by about 40%.": "Elektronik für vierrädrige Roboter über mehr als drei Entwicklungszyklen entworfen, gebaut und getestet, auch mehrlagige Platinen. Firmware-Einrichtung und Regressionstests per Skript automatisiert und die manuelle Testzeit so um rund 40 % verkürzt.",
"July 2020 to June 2022": "Juli 2020 bis Juni 2022",
"Head of Electronics, RGIT Robotics Club": "Leitung Elektronik, RGIT Robotics Club",
"Led the electrical engineering of competition robots, from PCB layout to battery distribution. The team earned All India Ranks 8 and 13 in the design and fabrication stages at RoboCon 2021 and 2022.": "Die Elektrotechnik der Wettbewerbsroboter geleitet, vom Platinenlayout bis zur Akkuverteilung. Das Team erreichte bei RoboCon 2021 und 2022 in den Phasen Entwurf und Fertigung die Plätze 8 und 13 in ganz Indien.",
"June 2020 to May 2022": "Juni 2020 bis Mai 2022",
"B.E. Electronics and Telecommunications": "B.E. Elektronik und Telekommunikation",
"Final grade 1.7 (German scale).": "Abschlussnote 1,7 (deutsche Skala).",

// Skills
"Robotics": "Robotik",
"ROS 2 Humble, Nav2, MoveIt, SLAM, AMCL, TF2, Gazebo, RViz, LiDAR, point clouds, NDT scan matching, sim-to-real transfer": "ROS 2 Humble, Nav2, MoveIt, SLAM, AMCL, TF2, Gazebo, RViz, LiDAR, Punktwolken, NDT-Scan-Matching, Sim-to-Real-Transfer",
"Programming": "Programmierung",
"Python (main language), C and C++, Embedded C, Bash, SQL, CMake, colcon, Git, Linux": "Python (Hauptsprache), C und C++, Embedded C, Bash, SQL, CMake, colcon, Git, Linux",
"Vision and learning": "Bildverarbeitung und Lernen",
"OpenCV, Bayesian optimization, surrogate modelling, machine learning coursework": "OpenCV, Bayessche Optimierung, Ersatzmodelle, maschinelles Lernen im Studium",
"Embedded": "Embedded-Systeme",
"NVIDIA Jetson, Raspberry Pi, ESP-32, STM32, Arduino, SPI, I2C, UART, oscilloscope debugging": "NVIDIA Jetson, Raspberry Pi, ESP-32, STM32, Arduino, SPI, I2C, UART, Fehlersuche mit dem Oszilloskop",
"Hardware design": "Hardwareentwicklung",
"Altium Designer, EasyEDA, Proteus, multi-layer PCBs, power distribution, signal integrity, EMC, Fusion 360": "Altium Designer, EasyEDA, Proteus, mehrlagige Platinen, Energieverteilung, Signalintegrität, EMV, Fusion 360",
"Languages": "Sprachen",
"Marathi (mother tongue), Hindi (native), English (C1), German (A2, working towards B1), Gujarati": "Marathi (Muttersprache), Hindi (muttersprachlich), Englisch (C1), Deutsch (A2, auf dem Weg zu B1), Gujarati",
"Videos": "Videos",
"SLAM navigation stack with AMCL localisation": "SLAM-Navigationsstack mit AMCL-Lokalisierung",
"Differential drive robot designed in Fusion 360": "Roboter mit Differentialantrieb, konstruiert in Fusion 360",
"A look at the e-Yantra competition": "Ein Blick auf den e-Yantra-Wettbewerb",
"Face mask detection with OpenCV and TensorFlow": "Maskenerkennung mit OpenCV und TensorFlow",

// About
"Portrait of Aaditya Auti, smiling, in a navy jacket and white shirt": "Porträt von Aaditya Auti, lächelnd, in dunkelblauem Sakko und weißem Hemd",
"It started with a bang": "Es begann mit einem Knall",
"In 6th grade I opened up a remote control car, because I wanted to know what made it move. I pulled out the motor and wanted to see it run on its own. I had no idea how many volts it needed, so I did what seemed logical: I put its wires straight into the wall socket.": "In der 6. Klasse habe ich ein ferngesteuertes Auto aufgeschraubt, weil ich wissen wollte, was es antreibt. Ich nahm den Motor heraus und wollte ihn allein laufen sehen. Wie viel Volt er brauchte, wusste ich nicht. Also tat ich, was mir logisch erschien: Ich steckte die Drähte direkt in die Steckdose.",
"The motor burst in my hands. We had guests at home that day. I was so scared that I ran out of the house.": "Der Motor zerplatzte in meinen Händen. An dem Tag hatten wir Gäste. Ich bekam solche Angst, dass ich aus dem Haus rannte.",
"The fear passed. The curiosity stayed. I kept opening every broken gadget I could find, just to see what was inside and how the parts moved. After 10th grade I chose a diploma because I wanted to learn with my hands, and then a degree in engineering, both in electronics and telecommunication. On the way I got to explore satellites, mechanical design and assembly, circuit design and code. I also burned a few components and development boards. I don’t call that failing. I call it experience.": "Die Angst verging. Die Neugier blieb. Ich öffnete jedes kaputte Gerät, das ich finden konnte, nur um zu sehen, was darin steckt und wie sich die Teile bewegen. Nach der 10. Klasse entschied ich mich für ein Diploma, weil ich praktisch lernen wollte, und danach für ein Ingenieurstudium, beides in Elektronik und Telekommunikation. Unterwegs lernte ich Satelliten, mechanische Konstruktion und Montage, Schaltungsentwurf und Programmieren kennen. Dabei sind auch ein paar Bauteile und Entwicklungsboards durchgebrannt. Ich nenne das nicht Scheitern. Ich nenne es Erfahrung.",
"After three years in the corporate world, working with databases, I knew where I wanted to be. I came back to robots and moved to Germany for my master’s.": "Nach drei Jahren mit Datenbanken in einem großen Unternehmen wusste ich, wo ich hingehöre. Ich kehrte zu den Robotern zurück und zog für meinen Master nach Deutschland.",
"Stay curious enough to open it, and patient enough to make it better.": "Bleib neugierig genug, um es zu öffnen, und geduldig genug, um es besser zu machen.",
"The best part of this journey is that I now do things for real that I once only dreamt of. When a robot I worked on moves for the first time, and then does its job better than I hoped, nothing else feels like it. In those moments I am living the dream of that kid with the motor.": "Das Schönste an diesem Weg ist, dass ich heute wirklich tue, wovon ich früher nur geträumt habe. Wenn sich ein Roboter, an dem ich gearbeitet habe, zum ersten Mal bewegt und seine Aufgabe dann besser erledigt als erhofft, ist das mit nichts zu vergleichen. In diesen Momenten lebe ich den Traum des Kindes mit dem Motor.",
"I didn’t get here alone. Thank you to my mentors, to everyone who taught me something along the way, and to the one person who guided me through every situation. A part of everything I build belongs to you.": "Ich bin nicht allein hierhergekommen. Danke an alle, die mich als Mentorinnen und Mentoren begleitet haben, an alle, die mir unterwegs etwas beigebracht haben, und an den einen Menschen, der mir in jeder Situation den Weg gezeigt hat. Ein Teil von allem, was ich baue, gehört euch.",
"Many more adventures are in the pipeline. Until then, I’ll keep learning. And these days, I check the voltage first.": "Viele weitere Abenteuer sind in Planung. Bis dahin lerne ich weiter. Und heute prüfe ich zuerst die Spannung.",

// Contact
"Get in touch": "Schreiben Sie mir",
"I'm based in Dortmund and glad to hear about roles, research projects and open-source robotics.": "Ich lebe in Dortmund und freue mich über Nachrichten zu Stellen, Forschungsprojekten und Open-Source-Robotik.",
"Copy": "Kopieren",
"Copied": "Kopiert",
"Select and copy": "Bitte markieren und kopieren",
"CV (PDF)": "Lebenslauf (PDF, englisch)",
};

// ---------- Switching ----------
{
  const root = document.documentElement, said = new Map(), texts = new Map(), names = [];
  let saved; try { saved = localStorage.getItem("lang"); } catch {}
  // A link that ends in ?lang=de opens the site in German.
  const asked = new URLSearchParams(location.search).get("lang");
  const pick = [asked, saved].find(l => l === "de" || l === "en") || "en";
  const inGerman = () => root.lang === "de";
  const word = (s, ...v) => (inGerman() && GERMAN[s] || s).replace(/\{(\d)\}/g, (_, i) => v[i]);
  root.lang = pick;

  // For texts that change while the page runs: write one, and keep it right when the language changes.
  window.write = (el, s, ...v) => {
    said.set(el, [s, v]);
    const now = word(s, ...v.map(x => typeof x === "function" ? x(root.lang) : x));
    if (el.textContent !== now) el.textContent = now;
  };

  // Everything else on the page. The English original of each piece is kept, so it can switch back.
  function collect() {
    const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let n; (n = walk.nextNode());) if (n.data.trim() in GERMAN && !said.has(n.parentNode)) texts.set(n, n.data);
    for (const el of document.querySelectorAll("[alt],[aria-label],[title]")) for (const a of ["alt", "aria-label", "title"]) if (GERMAN[el.getAttribute(a)]) names.push([el, a, el.getAttribute(a)]);
  }
  function show() {
    for (const [n, s] of texts) if (n.isConnected && !said.has(n.parentNode)) n.data = s.replace(s.trim(), () => word(s.trim()));
    for (const [el, a, s] of names) el.setAttribute(a, word(s));
    for (const [el, [s, v]] of said) window.write(el, s, ...v);
    for (const b of document.querySelectorAll("[data-lang]")) b.setAttribute("aria-pressed", b.dataset.lang === root.lang);
  }
  // Called once at the end of the page, before the 3D scenes start.
  window.startLanguages = () => {
    collect(); show();
    for (const b of document.querySelectorAll("[data-lang]")) b.addEventListener("click", () => {
      root.lang = b.dataset.lang; try { localStorage.setItem("lang", root.lang); } catch {}
      show();
    });
  };
}
