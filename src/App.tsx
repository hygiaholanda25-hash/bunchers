import { useState, useMemo } from 'react';
import { Search, Plus, Briefcase } from 'lucide-react';
import { SecurityGate } from './components/SecurityGate';
import { PostIdeaModal } from './components/PostIdeaModal';
import { IdeaCard } from './components/IdeaCard';
import { initialIdeas, categories } from './data';
import { Idea } from './types';

export default function App() {
  const [isSecure, setIsSecure] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [ideas, setIdeas] = useState<Idea[]>(initialIdeas);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todas');

  const handlePostIdea = (newIdeaData: Omit<Idea, 'id' | 'raised' | 'likes' | 'comments' | 'imageUrl'>) => {
    const newIdea: Idea = {
      ...newIdeaData,
      id: Date.now().toString(),
      raised: 0,
      likes: 0,
      comments: 0,
      imageUrl: `https://picsum.photos/seed/${Date.now()}/600/400`
    };
    setIdeas([newIdea, ...ideas]);
  };

  const handleLike = (id: string) => {
    setIdeas(ideas.map(idea => {
      if (idea.id === id) {
        const isLiked = !idea.liked;
        return {
          ...idea,
          liked: isLiked,
          likes: isLiked ? idea.likes + 1 : idea.likes - 1
        };
      }
      return idea;
    }));
  };

  const filteredIdeas = useMemo(() => {
    return ideas.filter(idea => {
      const matchesSearch = idea.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            idea.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'Todas' || idea.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [ideas, searchTerm, selectedCategory]);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {!isSecure && <SecurityGate onComplete={() => setIsSecure(true)} />}

      {/* Header */}
      <header className="bg-slate-900 text-white sticky top-0 z-30 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="bg-red-600 p-2 rounded-lg">
                <Briefcase className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold tracking-tight">Bunchers</span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#" className="text-slate-300 hover:text-white font-medium transition-colors">Feed</a>
              <a href="#" className="text-slate-300 hover:text-white font-medium transition-colors">Portfólio</a>
              <a href="#" className="text-slate-300 hover:text-white font-medium transition-colors">Mensagens</a>
            </nav>

            {/* CTA */}
            <div>
              <button 
                onClick={() => setIsModalOpen(true)}
                className="bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 rounded-lg font-semibold flex items-center space-x-2 transition-colors shadow-md hover:shadow-lg"
              >
                <Plus className="w-5 h-5" />
                <span className="hidden sm:inline">Postar Nova Ideia</span>
                <span className="sm:hidden">Postar</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Search and Filters Section */}
        <div className="mb-10 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <h1 className="text-3xl font-bold text-slate-900">Oportunidades de Investimento</h1>
            
            {/* Search Bar */}
            <div className="relative w-full md:w-96">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-slate-400" />
              </div>
              <input
                type="text"
                placeholder="Buscar ideias, patentes ou startups..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl leading-5 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-blue-900 transition-all shadow-sm"
              />
            </div>
          </div>

          {/* Category Filters */}
          <div className="flex overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 hide-scrollbar gap-2">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`whitespace-nowrap px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === category
                    ? 'bg-slate-900 text-white shadow-md'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Feed Grid */}
        {filteredIdeas.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredIdeas.map(idea => (
              <IdeaCard key={idea.id} idea={idea} onLike={handleLike} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-2xl border border-slate-100 shadow-sm">
            <Briefcase className="mx-auto h-12 w-12 text-slate-300 mb-4" />
            <h3 className="text-lg font-medium text-slate-900">Nenhuma ideia encontrada</h3>
            <p className="mt-2 text-slate-500">Tente ajustar seus filtros ou termo de busca.</p>
            <button 
              onClick={() => { setSearchTerm(''); setSelectedCategory('Todas'); }}
              className="mt-6 text-blue-900 font-medium hover:hover:underline"
            >
              Limpar filtros
            </button>
          </div>
        )}
      </main>

      {/* Modals */}
      <PostIdeaModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSubmit={handlePostIdea} 
      />
    </div>
  );
}
