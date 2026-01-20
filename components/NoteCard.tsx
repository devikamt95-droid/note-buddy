
import React from 'react';
import { Note } from '../types';

interface NoteCardProps {
  note: Note;
  onClick: (note: Note) => void;
}

const NoteCard: React.FC<NoteCardProps> = ({ note, onClick }) => {
  return (
    <div 
      onClick={() => onClick(note)}
      className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow cursor-pointer flex flex-col h-full"
    >
      {note.image && (
        <div className="h-40 overflow-hidden bg-slate-100">
          <img src={note.image} alt={note.title} className="w-full h-full object-cover" />
        </div>
      )}
      <div className="p-4 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <span className="text-xs font-semibold px-2 py-1 bg-blue-100 text-blue-700 rounded-full">
            {note.subject}
          </span>
          <span className="text-xs text-slate-500">{note.date}</span>
        </div>
        <h3 className="font-bold text-slate-800 mb-2 line-clamp-1">{note.title}</h3>
        <p className="text-sm text-slate-600 line-clamp-3 mb-4 flex-1">
          {note.content}
        </p>
        <div className="flex items-center text-xs text-slate-400 mt-auto">
          <i className="fa-solid fa-user-graduate mr-1"></i>
          <span>{note.author}</span>
        </div>
      </div>
    </div>
  );
};

export default NoteCard;
