
import React, { useState, useEffect, useMemo } from 'react';
import { Note, Subject } from './types';
import NoteCard from './components/NoteCard';
import NoteUpload from './components/NoteUpload';
import AISummary from './components/AISummary';

const App: React.FC = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubject, setSelectedSubject] = useState<string>('All');
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);

  // Initialize with some dummy data for demo purposes
  useEffect(() => {
    const saved = localStorage.getItem('notebuddy_notes');
    if (saved) {
      setNotes(JSON.parse(saved));
    } else {
      const initialNotes: Note[] = [
        {
          id: '1',
          title: 'Quantum Mechanics: Schrödinger Equation',
          subject: Subject.SCIENCE,
          content: 'Discussed the fundamental equation of wave mechanics. Key concept: The wavefunction ψ represents the probability amplitude of finding a particle in space.',
          author: 'Alex Chen',
          date: '2024-05-15',
          tags: ['physics', 'quantum'],
          image: 'https://picsum.photos/seed/quantum/800/400'
        },
        {
          id: '2',
          title: 'French Revolution: The Reign of Terror',
          subject: Subject.HISTORY,
          content: 'Period from Sept 1793 to July 1794. Robespierre led the Committee of Public Safety. Thousands were executed via guillotine to "save" the revolution from internal enemies.',
          author: 'Sarah Jenkins',
          date: '2024-05-14',
          tags: ['history', 'france'],
          image: 'https://picsum.photos/seed/history/800/400'
        },
        {
          id: '3',
          title: 'Binary Search Trees & Complexity',
          subject: Subject.CS,
          content: 'BST operations: Search, Insert, Delete. Average case complexity O(log n). Worst case (skewed tree) O(n). We looked at AVL trees as a solution for balancing.',
          author: 'Marco Rossi',
          date: '2024-05-14',
          tags: ['algorithms', 'cs'],
        }
      ];
      setNotes(initialNotes);
      localStorage.setItem('notebuddy_notes', JSON.stringify(initialNotes));
    }
  }, []);

  const handleUpload = (noteData: Omit<Note, 'id'>) => {
    const newNote: Note = {
      ...noteData,
      id: Math.random().toString(36).substr(2, 9),
    };
    const updated = [newNote, ...notes];
    setNotes(updated);
    localStorage.setItem('notebuddy_notes', JSON.stringify(updated));
    setIsUploadOpen(false);
  };

  const filteredNotes = useMemo(() => {
    return notes.filter(note => {
      const matchesSearch = note.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            note.content.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesSubject = selectedSubject === 'All' || note.subject === selectedSubject;
      return matchesSearch && matchesSubject;
    });
  }, [notes, searchTerm, selectedSubject]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Navigation */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center space-x-2">
              <div className="bg-blue-600 p-2 rounded-xl">
                <i className="fa-solid fa-book-open text-white"></i>
              </div>
              <span className="text-xl font-black text-slate-800 tracking-tight">NoteBuddy</span>
            </div>
            
            <div className="flex-1 max-w-md mx-8 hidden md:block">
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                  <i className="fa-solid fa-magnifying-glass"></i>
                </span>
                <input 
                  type="text" 
                  placeholder="Search notes, subjects, topics..." 
                  className="block w-full pl-10 pr-3 py-2 border border-slate-200 rounded-full leading-5 bg-slate-50 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-all"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <button 
                onClick={() => setIsUploadOpen(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full font-semibold shadow-sm transition-all flex items-center space-x-2"
              >
                <i className="fa-solid fa-plus"></i>
                <span className="hidden sm:inline">Share Notes</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Feed Content */}
          <div className="flex-1 space-y-8">
            <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-black text-slate-900">Your Class Feed</h1>
                <p className="text-slate-500">Crowdsourced knowledge for your success.</p>
              </div>
              
              <div className="flex items-center space-x-2 overflow-x-auto pb-2 sm:pb-0 no-scrollbar">
                {['All', ...Object.values(Subject)].map(sub => (
                  <button 
                    key={sub}
                    onClick={() => setSelectedSubject(sub)}
                    className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                      selectedSubject === sub 
                        ? 'bg-slate-900 text-white' 
                        : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                    }`}
                  >
                    {sub}
                  </button>
                ))}
              </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredNotes.length > 0 ? (
                filteredNotes.map(note => (
                  <NoteCard key={note.id} note={note} onClick={setSelectedNote} />
                ))
              ) : (
                <div className="col-span-full py-12 text-center bg-white rounded-2xl border border-dashed border-slate-300">
                  <i className="fa-solid fa-folder-open text-4xl text-slate-200 mb-4 block"></i>
                  <p className="text-slate-500">No notes found for this category.</p>
                </div>
              )}
            </div>
          </div>

          {/* AI Panel */}
          <aside className="lg:w-80 w-full shrink-0">
            <div className="sticky top-24">
              <AISummary notes={filteredNotes} />
            </div>
          </aside>
        </div>
      </main>

      {/* Modals */}
      {isUploadOpen && (
        <NoteUpload 
          onClose={() => setIsUploadOpen(false)} 
          onUpload={handleUpload} 
        />
      )}

      {selectedNote && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl relative">
            <button 
              onClick={() => setSelectedNote(null)}
              className="absolute top-4 right-4 bg-white/80 backdrop-blur rounded-full p-2 shadow-sm z-10 hover:bg-white transition-colors"
            >
              <i className="fa-solid fa-xmark text-lg"></i>
            </button>
            {selectedNote.image && (
              <img src={selectedNote.image} alt={selectedNote.title} className="w-full h-64 object-cover" />
            )}
            <div className="p-8">
              <div className="flex items-center space-x-3 mb-4">
                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-bold">
                  {selectedNote.subject}
                </span>
                <span className="text-slate-400 text-sm">{selectedNote.date}</span>
              </div>
              <h2 className="text-3xl font-black text-slate-900 mb-6">{selectedNote.title}</h2>
              <div className="prose prose-slate max-w-none">
                <p className="text-lg text-slate-700 leading-relaxed whitespace-pre-wrap">
                  {selectedNote.content}
                </p>
              </div>
              <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold">
                    {selectedNote.author[0]}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-800">Shared by {selectedNote.author}</p>
                    <p className="text-xs text-slate-400">Class Representative</p>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button className="p-2 text-slate-400 hover:text-blue-600 transition-colors">
                    <i className="fa-solid fa-heart"></i>
                  </button>
                  <button className="p-2 text-slate-400 hover:text-blue-600 transition-colors">
                    <i className="fa-solid fa-share-nodes"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-slate-400 text-sm">
            &copy; 2024 NoteBuddy - Helping students bridge the gap.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
