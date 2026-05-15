import React, { useState, useEffect } from 'react'
import Dashboard from './pages/Dashboard' // Asegúrate de que la ruta sea correcta
const App = () => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Definimos las dos URLs de Node-RED
  const PRODUCTS_URL = 'http://localhost:1880/get-products';
  const CRM_URL = 'http://localhost:1880/crm-data'; 

  useEffect(() => {
    const fetchAllData = async () => {
      try {
        setLoading(true);

        const [resProducts, resCRM] = await Promise.all([
          fetch(PRODUCTS_URL).catch(() => null), // catch por si una falla no rompa la otra
          fetch(CRM_URL).catch(() => null)
        ]);

        let products = [];
        let crm = [];

        if (resProducts && resProducts.ok) {
          products = await resProducts.json();
        }

        if (resCRM && resCRM.ok) {
          crm = await resCRM.json();
        }

        // Combinamos todo en un solo objeto que el Dashboard pueda entender
        // Si crm ya es un objeto con .prospects, lo expandimos, si no, lo asignamos.
        const combinedData = {
          allProducts: Array.isArray(products) ? products : [],
          prospects: Array.isArray(crm) ? crm : (crm?.prospects || []),
          totals: crm?.totals || null 
        };

        console.log("Datos Combinados:", combinedData);
        setData(combinedData);
        
      } catch (err: any) {
        console.error('Error al conectar con Node-RED:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchAllData();
  }, []);

  if (loading) {
    return (
      <div className='min-h-screen flex items-center justify-center bg-[#F8F9FA]'>
        <div className='flex flex-col items-center gap-4'>
          <div className='w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin'></div>
          <p className='text-gray-500 font-medium animate-pulse'>Sincronizando Inventario y CRM...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className='min-h-screen flex items-center justify-center bg-red-50 p-6'>
        <div className='bg-white p-8 rounded-3xl shadow-xl border border-red-100 max-w-md text-center'>
          <div className='text-red-500 text-5xl mb-4'>⚠️</div>
          <h2 className='text-xl font-bold text-gray-900 mb-2'>Error de Conexión</h2>
          <p className='text-gray-500 mb-6'>{error}</p>
          <button onClick={() => window.location.reload()} className='bg-red-500 text-white px-6 py-2 rounded-xl font-bold'>Reintentar</button>
        </div>
      </div>
    );
  }

  return <Dashboard data={data} />;
};

export default App;