import { useState } from 'react'
import {
  LineChart,
  User,
  ShoppingBag,
  Box,
  Package,
  ArrowRight,
  Users
} from 'lucide-react'

// --- INTERFACES ---
export interface Product {
  id?: string | number
  name: string
  price: string | number
  qty?: number
  description?: string
}

export interface Prospect {
  prospectId: string
  prospectName: string
  userTotalItems: number
  productsInBag: (Product | string)[]
}

export interface Totals {
  totalProspects: number
  totalProducts: number
  totalQuantity: number
}

export interface DashboardData {
  allProducts: Product[]
  prospects: Prospect[]
  totals: Totals | null
}

interface DashboardProps {
  data: DashboardData | (Product | Prospect)[] | null
}

type TabType = 'Products' | 'Lead' | 'Prospect'

const Dashboard = ({ data }: DashboardProps) => {
  const [activeTab, setActiveTab] = useState<TabType>('Lead')


  const prospectsList: Prospect[] = Array.isArray(data)
    ? data.filter((i): i is Prospect => 'prospectId' in i || 'prospectName' in i)
    : data?.prospects || []

  const allProducts: Product[] = Array.isArray(data)
    ? data.filter((i): i is Product => 'price' in i && !('prospectId' in i))
    : data?.allProducts || []

  const totals = (!Array.isArray(data) && data?.totals) || {
    totalProspects: prospectsList.length,
    totalProducts: allProducts.length,
    totalQuantity: prospectsList.reduce(
      (acc, curr) => acc + (Number(curr.userTotalItems) || 0),
      0
    )
  }

  return (
    <div className='bg-[#F8F9FA] min-h-screen font-sans text-[#1A1C1E]'>

      <header className='bg-white border-b border-gray-100 px-12 py-6'>
        <div className='flex items-center gap-4'>
          <div className='bg-[#3B82F6] p-2 rounded-xl text-white shadow-lg shadow-blue-100'>
            <LineChart size={24} />
          </div>
          <div>
            <h1 className='text-2xl font-bold tracking-tight'>
              Business Analytics CRM
            </h1>
            <p className='text-gray-500 text-sm'>
              Direct oversight for CRM operations.
            </p>
          </div>
        </div>
      </header>

      <div className='max-w-[1400px] mx-auto p-10'>

        <nav className='flex gap-6 mb-8 border-b border-gray-100 pb-2'>
          {[
            {
              id: 'Products' as TabType,
              icon: <Box size={18} />,
              label: 'Products'
            },
            { id: 'Lead' as TabType, icon: <User size={18} />, label: 'Lead' },
            {
              id: 'Prospect' as TabType,
              icon: <ShoppingBag size={18} />,
              label: 'Prospect'
            }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                activeTab === tab.id
                  ? 'bg-white shadow-md border border-gray-100 text-blue-600'
                  : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </nav>


        {activeTab === 'Lead' && (
          <div className='space-y-4 animate-in fade-in duration-500'>
            <h2 className='text-xl font-bold mb-6 text-gray-700'>
              Registered Users
            </h2>
            {prospectsList.length > 0 ? (
              prospectsList.map((p, i) => (
                <div
                  key={p.prospectId || i}
                  className='bg-white p-6 rounded-3xl border border-gray-100 flex items-center justify-between shadow-sm'
                >
                  <div className='flex items-center gap-6'>
                    <div className='w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold text-lg'>
                      {p.prospectName?.charAt(0) || '?'}
                    </div>
                    <div>
                      <h3 className='font-bold text-lg text-gray-900'>
                        {p.prospectName || 'Sin Nombre'}
                      </h3>
                      <p className='text-blue-500 text-xs font-mono font-bold'>
                        ID: #{p.prospectId}
                      </p>
                    </div>
                  </div>
                  <div className='text-right px-4'>
                    <span className='text-xs font-bold text-gray-400 block uppercase'>
                      Status
                    </span>
                    <span className='text-sm font-bold text-green-500'>
                      Active
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <NoData message='No hay usuarios registrados en la DB' />
            )}
          </div>
        )}


        {activeTab === 'Products' && (
          <div className='space-y-4 animate-in fade-in duration-500'>
            <h2 className='text-xl font-bold mb-6 text-gray-700'
>
            </h2>
            {allProducts.length > 0 ? (
              allProducts.map((prod, i) => (
                <div
                  key={i}
                  className='bg-white p-6 rounded-[2.5rem] border border-gray-100 flex items-center justify-between shadow-sm hover:shadow-md transition-all'
                >
                  <div className='flex items-center gap-6'>
                    <div className='w-14 h-14 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 shadow-sm'>
                      <Package size={24} />
                    </div>
                    <div>
                      <h3 className='text-lg font-bold text-gray-900'>
                        {prod.name}
                      </h3>
                      <p className='text-sm text-gray-400 max-w-md line-clamp-1'>
                        {prod.description}
                      </p>
                    </div>
                  </div>
                  <div className='flex items-center gap-10'>
                    <div className='text-right'>
                      <p className='text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1'>
                        Unit Price
                      </p>
                      <p className='text-2xl font-black text-blue-600'>
                        ${prod.price}
                      </p>
                    </div>
                    <button className='text-gray-300 hover:text-blue-500 p-2'>
                      <ArrowRight size={20} />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <NoData message='No hay productos disponibles en el inventario' />
            )}
          </div>
        )}


        {activeTab === 'Prospect' && (
          <div className='animate-in fade-in duration-500'>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-8 mb-12'>
              <div className='bg-white p-8 rounded-[2.5rem] border border-gray-100 flex items-center gap-6 shadow-sm'>
                <div className='bg-blue-50 p-4 rounded-2xl text-blue-600'>
                  <Users size={24} />
                </div>
                <div>
                  <p className='text-[11px] font-bold text-gray-400 uppercase mb-1'>
                    Total Prospects
                  </p>
                  <h3 className='text-4xl font-black'>
                    {totals.totalProspects}
                  </h3>
                </div>
              </div>
              {/* (Repetir para los otros 2 totales con el mismo diseño) */}
            </div>

            <div className='space-y-10'>
              {prospectsList.map((prospect, idx) => (
                <div
                  key={prospect.prospectId || idx}
                  className='bg-white rounded-[2.5rem] border border-gray-100 overflow-hidden shadow-sm'
                >
                  <div className='p-10 flex justify-between items-center'>
                    <div className='flex items-center gap-6'>
                      <div className='w-16 h-16 rounded-full bg-[#3B82F6] flex items-center justify-center text-white text-2xl font-bold shadow-lg shadow-blue-100'>
                        {prospect.prospectName?.charAt(0)}
                      </div>
                      <div>
                        <h3 className='text-2xl font-bold'>
                          {prospect.prospectName}
                        </h3>
                        <p className='text-gray-400 text-sm font-medium'>
                          ID: #{prospect.prospectId}
                        </p>
                      </div>
                    </div>
                    <div className='text-right'>
                      <p className='text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1'>
                        Total Items
                      </p>
                      <p className='text-4xl font-black'>
                        {prospect.userTotalItems}
                      </p>
                    </div>
                  </div>

                  <div className='bg-[#F8F9FA]/50 p-10 border-t border-gray-50'>
                    <p className='text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-8 flex items-center gap-3'>
                      <ShoppingBag size={18} className='text-blue-500' />
                      Products in Bag
                    </p>
                    <div className='space-y-3'>
                      {prospect.productsInBag?.map((item, pIdx) => (
                        <div
                          key={pIdx}
                          className='flex items-center justify-between p-5 bg-white rounded-3xl border border-gray-100 shadow-sm'
                        >
                          <div className='flex items-center gap-5'>
                            <div className='w-10 h-10 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 font-bold'>
                              {pIdx + 1}
                            </div>
                            <span className='font-bold text-gray-800'>
                              {typeof item === 'string' ? item : item.name}
                            </span>
                          </div>
                          {typeof item !== 'string' && (
                            <p className='text-lg font-black text-gray-800'>
                              ${item.price}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

const NoData = ({ message }: { message: string }) => (
  <div className='py-20 border-2 border-dashed border-gray-200 rounded-[2.5rem] flex flex-col items-center justify-center text-gray-400 bg-white/50'>
    <Package size={48} className='mb-4 opacity-20' />
    <p className='font-medium italic'>{message}</p>
  </div>
)

export default Dashboard
