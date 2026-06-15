function Skills() {

const skillGroups=[

{
title:"Programming Languages",

description:
"Strong foundation in programming with experience in problem solving and application development.",

skills:["C","Java","Python"]
},

{
title:"Core Computer Science",

description:
"Knowledge of core computer science concepts and efficient problem solving techniques.",

skills:["DSA","DAA","DBMS","OOPS","Operating Systems"]
},

{
title:"Tools & Database",

description:
"Experience working with database systems and development tools for building applications.",

skills:["MySQL","MySQL Workbench","Git","GitHub"]
}

]

return(

<section id="skills">

<h1 className="text-5xl font-bold text-center mb-6">

Skills & Expertise

</h1>

<p className="text-center text-gray-400 mb-8">

My technical skills span programming, software development,
problem solving and database management.

</p>

<div className="grid md:grid-cols-3 gap-8">

{skillGroups.map((group,index)=>(

<div
key={index}
className="glass p-8 h-full hover:-translate-y-2 transition duration-500"
>

<h2 className="text-2xl font-bold text-cyan-400">

{group.title}

</h2>

<p className="mt-4 text-gray-400">

{group.description}

</p>

<div className="flex flex-wrap gap-3 mt-6">

{group.skills.map((skill,i)=>(

<span
key={i}
className="bg-cyan-500 px-4 py-2 rounded-full"
>

{skill}

</span>

))}

</div>

</div>

))}

</div>

</section>

)

}

export default Skills