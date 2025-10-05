import { LucideProps, HelpCircle, HardHat, Trash2, Lightbulb, TrafficCone, Wrench } from 'lucide-react';

export const getIconForCategory = (category: string): React.ComponentType<LucideProps> => {
  switch (category) {
    case 'Pothole':
      return HardHat;
    case 'Garbage':
      return Trash2;
    case 'Streetlight':
      return Lightbulb;
    case 'Traffic':
      return TrafficCone;
    case 'Water':
      return Wrench;
    case 'Other':
    default:
      return HelpCircle;
  }
};
