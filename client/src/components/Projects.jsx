function Projects(){

const projects=[

{
title:"Auto Bell System",
tech:"C",
description:
"This project implements an Automatic Doorbell System using the C programming language in an online simulator. The system automatically detects the presence of a visitor using simulated sensor input and triggers a doorbell alert.The project demonstrates basic concepts of embedded systems, sensor-based automation, and event-driven programming.Features:1>Automatic visitor detection using simulated sensor input 2>Doorbell alert triggered automatically 3>Simple logic implemented in C 4>Demonstrates basic automation concepts.",
github:"https://github.com/Mounika1234404/Automatic-Door-Bell"
},

{
title:"Food Delivery Application",
tech:"Java + DSA",
description:
"Food Delivery Console Application built in Java using Segment Tree for efficient restaurant location search. Includes customer ordering system and admin menu management.🍔 Food Delivery Application (Java) ,This is a Java-based console food delivery system that simulates a simplified food ordering platform. The application allows customers to search restaurants based on location and order food, while admins can manage restaurants and menu items.",
github:"https://github.com/sudhimadhuri2024-spec/foodDelivery"
},

{
title:"Tents GUI Game",
tech:"Java + DAA",
description:
"Tents Game is a puzzle-based Java Swing application where players place tents next to trees while following specific rules. The game includes a graphical interface, grid-based gameplay, timer, and validation logic. It demonstrates concepts like backtracking, event handling, and GUI design to create an interactive logic puzzle experience.",
github:"https://github.com/sudhimadhuri2024-spec/tentsMindGame"
},

{
title:"Hospital Appointment System",
tech:"Frontend + Backend + MySQL",
description:
"A full-stack Hospital Appointment Management System developed using Node.js, Express, and MySQL. The project demonstrates core DBMS concepts including normalization (1NF, 2NF, 3NF), relational schema design, and DML operations. It provides a user-friendly web interface to manage patients, doctors, and appointments efficiently.",
github:"https://github.com/sudhimadhuri2024-spec/hospital_management_system"
}

]

return(

<section id="projects" className="mt-0">

<h1 className="text-5xl font-bold text-center mb-3">

Projects

</h1>

<p className="text-center text-gray-400 mb-12">

Projects built using programming concepts,
data structures and database systems.

</p>

<div className="grid md:grid-cols-2 gap-8">

{projects.map((project,index)=>(

<div
key={index}
className="glass p-8 min-h-[280px] hover:-translate-y-2 transition duration-500"
>

<h2 className="text-3xl font-bold text-cyan-400">

{project.title}

</h2>

<p className="mt-3 text-gray-300">

{project.tech}

</p>

<p className="mt-5 text-gray-400">

{project.description}

</p>

<div className="mt-6 flex gap-4">

<a
href={project.github}
target="_blank"
rel="noopener noreferrer"
>

<button
className="bg-cyan-500 px-5 py-2 rounded-xl"
>

View on GitHub

</button>

</a>

<button
className="border border-cyan-500 px-5 py-2 rounded-xl"
>

Live Demo

</button>

</div>

</div>

))}

</div>

</section>

)

}

export default Projects