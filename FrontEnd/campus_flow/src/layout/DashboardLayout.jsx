import React, { Children } from 'react'
import Navbar from '../components/layouts/Navbar'
import Sidebar from '../components/layouts/Sidebar'

export default function DashboardLayout({children}) {
  return (
    <div className="min-h-screen bg-slate-200">
        <Navbar/>

        <div className='flex'>
            <Sidebar/>
            <main className='flex-1 p-6'>
                {children}
            </main>
        </div>
    </div>
  )
}
