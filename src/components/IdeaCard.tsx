import { Idea } from '../types';
import { ThumbsUp, MessageSquare } from 'lucide-react';

interface IdeaCardProps {
  idea: Idea;
  onLike: (id: string) => void;
}

export function IdeaCard({ idea, onLike }: IdeaCardProps) {
  const progress = Math.min(100, Math.round((idea.raised / idea.goal) * 100));

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(value);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-md transition-shadow flex flex-col h-full">
      <div className="h-48 overflow-hidden relative">
        <img 
          src={idea.imageUrl} 
          alt={idea.title} 
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-blue-900 shadow-sm">
          {idea.category}
        </div>
      </div>
      
      <div className="p-5 flex-grow flex flex-col">
        <h3 className="text-xl font-bold text-slate-900 mb-2 line-clamp-2">{idea.title}</h3>
        <p className="text-slate-600 text-sm mb-6 line-clamp-3 flex-grow">{idea.description}</p>
        
        <div className="space-y-3 mb-6">
          <div className="flex justify-between text-sm font-medium">
            <span className="text-slate-900">{formatCurrency(idea.raised)}</span>
            <span className="text-slate-500">de {formatCurrency(idea.goal)}</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
            <div 
              className="bg-blue-900 h-2.5 rounded-full transition-all duration-1000 ease-out" 
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <div className="text-xs text-slate-500 text-right">{progress}% captado</div>
        </div>
        
        <div className="flex items-center justify-between pt-4 border-t border-slate-100 mt-auto">
          <div className="flex space-x-4">
            <button 
              onClick={() => onLike(idea.id)}
              className={`flex items-center space-x-1.5 text-sm transition-colors ${idea.liked ? 'text-red-600' : 'text-slate-500 hover:text-red-600'}`}
            >
              <ThumbsUp className={`w-4 h-4 ${idea.liked ? 'fill-current' : ''}`} />
              <span>{idea.likes}</span>
            </button>
            <button className="flex items-center space-x-1.5 text-sm text-slate-500 hover:text-blue-900 transition-colors">
              <MessageSquare className="w-4 h-4" />
              <span>{idea.comments}</span>
            </button>
          </div>
          <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors shadow-sm">
            Investir
          </button>
        </div>
      </div>
    </div>
  );
}
