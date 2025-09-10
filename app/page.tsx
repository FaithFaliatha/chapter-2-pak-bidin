// app/page.js
const HomePage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-cover bg-center px-6">
      <div className="flex flex-col md:flex-row items-center md:items-start bg-amber-900/70 rounded-2xl shadow-xl p-10 max-w-5xl w-full text-white">
        
        {/* Profile Image */}
        <div className="flex-shrink-0">
          <img
            src="../pngtree-business-daytime-mens-office-professional-wear-photography-map-with-map-image_823023.jpg"
            alt="Profile"
            className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-white shadow-lg"
          />
        </div>

        {/* Text Content */}
        <div className="mt-6 md:mt-0 md:ml-8 text-center md:text-left">
          <h1 className="text-2xl md:text-3xl font-bold">Hi, I’m Nicolash</h1>
          <p className="text-base md:text-lg mt-2 font-medium">A Frontend Developer</p>
          <p className="mt-4 leading-relaxed max-w-xl">
            I craft the digital experiences users see and interact with. 
            From beautiful layouts to responsive designs, they turn ideas 
            into engaging, user-friendly interfaces that work seamlessly 
            across all devices.
          </p>
        </div>
      </div>
    </div>
  );
};

export default HomePage;

