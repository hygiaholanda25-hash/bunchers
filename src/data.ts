import { Idea } from './types';

export const initialIdeas: Idea[] = [
  {
    id: '1',
    title: 'Embalagens Biodegradáveis de Algas',
    category: 'Sustentabilidade',
    description: 'Substituição de plásticos de uso único por um material 100% compostável feito a partir de algas marinhas.',
    raised: 150000,
    goal: 500000,
    likes: 342,
    comments: 45,
    imageUrl: 'https://picsum.photos/seed/algae/600/400'
  },
  {
    id: '2',
    title: 'Assistente Médico IA',
    category: 'Saúde',
    description: 'Sistema de triagem baseado em IA para hospitais, reduzindo o tempo de espera em até 40%.',
    raised: 800000,
    goal: 1000000,
    likes: 890,
    comments: 120,
    imageUrl: 'https://picsum.photos/seed/healthai/600/400'
  },
  {
    id: '3',
    title: 'Hub de Casa Inteligente Universal',
    category: 'IoT',
    description: 'Um único dispositivo para controlar todas as marcas de smart home sem necessidade de múltiplas pontes.',
    raised: 50000,
    goal: 200000,
    likes: 156,
    comments: 22,
    imageUrl: 'https://picsum.photos/seed/smarthome/600/400'
  },
  {
    id: '4',
    title: 'Carne Cultivada em Laboratório',
    category: 'Alimentação',
    description: 'Produção de carne bovina em laboratório com custo reduzido e zero impacto ambiental.',
    raised: 2500000,
    goal: 5000000,
    likes: 1205,
    comments: 340,
    imageUrl: 'https://picsum.photos/seed/labmeat/600/400'
  },
  {
    id: '5',
    title: 'Bateria de Grafeno para EVs',
    category: 'Tecnologia',
    description: 'Baterias para veículos elétricos que carregam em 5 minutos e duram 3x mais.',
    raised: 4000000,
    goal: 10000000,
    likes: 2500,
    comments: 890,
    imageUrl: 'https://picsum.photos/seed/graphene/600/400'
  }
];

export const categories = [
  'Todas',
  'Tecnologia',
  'Sustentabilidade',
  'Saúde',
  'IoT',
  'Alimentação'
];
