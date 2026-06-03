import { createClient } from '../utils/supabase';
import BentoGrid from '../components/BentoGrid';
import { Sidebar } from '../components/Sidebar'; // Add this import
import { Course } from '../types/database.types';

export const revalidate = 0;

export default async function DashboardPage() {
  const supabase = await createClient();
  
  const { data: courses, error } = await supabase
    .from('courses')
    .select('*')
    .order('created_at', { ascending: true });

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#050505] text-red-400 p-6">
        <div className="text-center p-8 border border-red-950 bg-red-950/20 rounded-2xl max-w-md font-sans">
          <h2 className="text-xl font-bold mb-2">Supabase Connection Error</h2>
          <p className="text-sm text-neutral-400">{error.message}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[#050505] text-neutral-100 font-sans selection:bg-indigo-500/30">
      {/* 🛠️ Placed perfectly alongside content container */}
      <Sidebar />
      
      <div className="flex-1 overflow-y-auto">
        <header className="p-6 max-w-7xl mx-auto border-b border-neutral-900 flex justify-between items-center">
          <span className="text-xs uppercase font-mono tracking-widest text-neutral-500">
            System Live // Hardware Accelerated UI
          </span>
        </header>
        <BentoGrid courses={(courses as Course[]) || []} />
      </div>
    </div>
  );
}