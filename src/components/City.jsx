const City = ({ city }) => {
  return (
    <div className="flex flex-col md:flex-row bg-white rounded-xl shadow-md overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-xl min-w-[400px]">
      <img src={city.image} alt={city.name} className="w-full md:w-1/2 h-64 object-cover"/>
      <div className="p-6 flex flex-col justify-center">
        <h2 className="text-2xl font-semibold text-gray-800">{city.name}</h2>
        <p className="text-sm text-gray-500 mb-2">{city.country}</p>
        <p className="text-gray-700 text-base">{city.description}</p>
      </div>
    </div>
  );
};

export default City;