import profile from "../assets/profile.jpeg";

function Hero() {

return (

<section className="min-h-[80vh] flex items-center pt-10">

<div className="grid md:grid-cols-2 gap-10 items-center w-full">

<div>

<p className="text-cyan-400 text-xl">
Hello, I'm
</p>

<h1 className="text-7xl font-bold mt-4">

Rongali Sudhi Madhuri

</h1>

<h2 className="text-3xl mt-5 text-gray-300">

Software Developer | CSE Student

</h2>

<p className="mt-6 text-gray-400 leading-8">

I am a Computer Science Engineering student at
Amrita Vishwa Vidyapeetham with keen interest
in software development and problem solving.

</p>

<div className="mt-10 flex gap-5">

<button className="bg-cyan-500 px-6 py-3 rounded-xl">

Resume

</button>

<button className="border border-cyan-500 px-6 py-3 rounded-xl">

Contact Me

</button>

</div>

</div>


<div className="flex justify-center">

  <div className="glass p-3">

    <img
      src={profile}
      alt="Rongali Sudhi Madhuri"
      className="w-80 h-80 object-cover rounded-full border-4 border-cyan-400 shadow-lg"
    />

  </div>

</div>

</div>

</section>

)

}

export default Hero