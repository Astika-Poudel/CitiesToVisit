import { useEffect, useState } from 'react';
import { database } from './firebase';
import { ref, onValue } from 'firebase/database';
import City from './components/City';

const App = () => {
  const [cities, setCities] = useState([]);

  useEffect(() => {
    const citiesRef = ref(database, 'cities');
    onValue(citiesRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        setCities(Object.values(data));
      }
    });
  }, []);

  return (
    <div className="min-h-screen bg-gray-200 py-12 px-4">
      <h1 className="text-4xl font-bold text-center mb-16 text-gray-800">CITIES TO VISIT IN EUROPE</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 px-4">
        {cities.map((city) => (
          <City key={city.name} city={city} />
        ))}
      </div>
    </div>
  );
};

export default App;

      